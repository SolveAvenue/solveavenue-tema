<?php
/**
 * Solve Avenue: tema con las herramientas y sus páginas.
 *
 * pages/manifest.json lista las páginas; pages/<idioma>-<id>.json guarda el diseño de cada una.
 * Los textos de esas páginas viven en WordPress y se pueden editar desde Páginas.
 */
defined( 'ABSPATH' ) || exit;

function sa_version() {
	return wp_get_theme( get_template() )->get( 'Version' );
}

function sa_json( $name ) {
	static $cache = array();
	if ( ! isset( $cache[ $name ] ) ) {
		$file           = get_template_directory() . '/pages/' . $name . '.json';
		$cache[ $name ] = is_readable( $file ) ? json_decode( file_get_contents( $file ), true ) : array();
	}
	return $cache[ $name ];
}

/** Páginas creadas por el tema: clave "en-cabe" => ID. Incluye borradores y papelera. */
function sa_page_ids( $refresh = false ) {
	static $ids = null;
	if ( null === $ids || $refresh ) {
		$ids   = array();
		$found = get_posts(
			array(
				'post_type'        => 'page',
				'post_status'      => array( 'publish', 'draft', 'pending', 'private', 'future', 'trash' ),
				'meta_key'         => '_sa_key',
				'numberposts'      => -1,
				'orderby'          => 'ID',
				'order'            => 'ASC',
				'suppress_filters' => true,
			)
		);
		foreach ( $found as $p ) {
			$key = get_post_meta( $p->ID, '_sa_key', true );
			if ( ! isset( $ids[ $key ] ) ) {
				$ids[ $key ] = $p->ID;
			}
		}
	}
	return $ids;
}

function sa_url( $key ) {
	$ids = sa_page_ids();
	if ( isset( $ids[ $key ] ) && 'publish' === get_post_status( $ids[ $key ] ) ) {
		return get_permalink( $ids[ $key ] );
	}
	return home_url( '/' );
}

/** Clave de la página que se está viendo, o '' si no es una del tema. */
function sa_current_key() {
	return is_page() ? (string) get_post_meta( get_queried_object_id(), '_sa_key', true ) : '';
}

function sa_lang() {
	$key = sa_current_key();
	if ( $key ) {
		return substr( $key, 0, 2 );
	}
	$ids = sa_page_ids();
	if ( is_page() && isset( $ids['es-home'] ) && in_array( $ids['es-home'], get_post_ancestors( get_queried_object_id() ), true ) ) {
		return 'es';
	}
	return 'en';
}

/** Cambia {{u:en-cabe}} por la dirección real y rellena título y resumen. */
function sa_fill( $html, $post = null ) {
	$html = preg_replace_callback(
		'/\{\{u:([a-z]{2}-\w+)\}\}/',
		function ( $m ) {
			return esc_url( sa_url( $m[1] ) );
		},
		$html
	);
	return strtr(
		$html,
		array(
			'{{h1}}' => $post ? esc_html( get_the_title( $post ) ) : '',
			'{{d}}'  => $post ? esc_html( $post->post_excerpt ) : '',
		)
	);
}

/* ---------- Creación y actualización de páginas ---------- */

function sa_hash( $id ) {
	$p = get_post( $id );
	return md5( $p->post_title . '|' . $p->post_excerpt . '|' . $p->post_content );
}

/** Crea las páginas que falten y pone al día solo las que nadie ha editado. */
function sa_sync() {
	$ids = sa_page_ids( true );
	$res = array( 'new' => 0, 'updated' => 0, 'kept' => 0 );
	foreach ( sa_json( 'manifest' ) as $key => $m ) {
		$data = array(
			'post_title'   => $m['title'],
			'post_excerpt' => $m['excerpt'],
			'post_content' => $m['content'],
		);
		if ( isset( $ids[ $key ] ) ) {
			$id = $ids[ $key ];
			if ( 'trash' === get_post_status( $id ) ) {
				continue;
			}
			if ( sa_hash( $id ) !== get_post_meta( $id, '_sa_hash', true ) ) {
				++$res['kept'];
				sa_sync_seo( $id, $m );
				continue;
			}
			wp_update_post( wp_slash( $data + array( 'ID' => $id ) ) );
			++$res['updated'];
		} else {
			$id = wp_insert_post(
				wp_slash(
					$data + array(
						'post_type'      => 'page',
						'post_status'    => 'publish',
						'post_name'      => $m['slug'],
						'post_parent'    => $m['parent'] && isset( $ids[ $m['parent'] ] ) ? $ids[ $m['parent'] ] : 0,
						'comment_status' => 'closed',
						'ping_status'    => 'closed',
					)
				)
			);
			if ( ! $id || is_wp_error( $id ) ) {
				continue;
			}
			update_post_meta( $id, '_sa_key', $key );
			$ids[ $key ] = $id;
			++$res['new'];
		}
		clean_post_cache( $id );
		update_post_meta( $id, '_sa_hash', sa_hash( $id ) );
		sa_sync_seo( $id, $m );
	}
	sa_page_ids( true );
	update_option( 'sa_resave', 1 ); // Se guardan otra vez en la siguiente carga, para el mapa del sitio.
	update_option( 'sa_version', sa_version() );
	return $res;
}

/** Guarda título y descripción de Google también para Yoast y Rank Math, sin pisar lo escrito a mano. */
function sa_sync_seo( $id, $m ) {
	$old  = (array) get_post_meta( $id, '_sa_seo', true );
	$new  = array( 't' => $m['seo'][0], 'd' => $m['seo'][1] );
	$keys = array(
		't' => array( '_sa_title', '_yoast_wpseo_title', 'rank_math_title' ),
		'd' => array( '_sa_desc', '_yoast_wpseo_metadesc', 'rank_math_description' ),
	);
	foreach ( $keys as $k => $metas ) {
		foreach ( $metas as $meta ) {
			$now = (string) get_post_meta( $id, $meta, true );
			if ( '' === $now || ( isset( $old[ $k ] ) && $now === $old[ $k ] ) ) {
				update_post_meta( $id, $meta, wp_slash( $new[ $k ] ) );
			}
		}
	}
	update_post_meta( $id, '_sa_seo', wp_slash( $new ) );
}

/** Pone la portada inglesa como página de inicio y direcciones legibles. */
function sa_set_front() {
	$ids = sa_page_ids( true );
	if ( empty( $ids['en-home'] ) ) {
		return;
	}
	update_option( 'show_on_front', 'page' );
	update_option( 'page_on_front', $ids['en-home'] );
	if ( ! get_option( 'permalink_structure' ) ) {
		global $wp_rewrite;
		$wp_rewrite->set_permalink_structure( '/%postname%/' );
	}
	flush_rewrite_rules();
	update_option( 'sa_flush', 1 ); // Al activar el tema puede no escribirse .htaccess: se repite en la siguiente pantalla del panel.
}

/** ¿WordPress recién instalado? Solo entonces se monta todo sin preguntar. */
function sa_is_fresh() {
	$count = wp_count_posts( 'page' )->publish + wp_count_posts( 'post' )->publish;
	return 'posts' === get_option( 'show_on_front' ) && $count <= 2;
}

add_action(
	'after_switch_theme',
	function () {
		if ( ! get_option( 'sa_version' ) && sa_is_fresh() ) {
			sa_sync();
			sa_set_front();
		}
	}
);

// Al subir una versión nueva del tema, añade sus páginas.
add_action(
	'admin_init',
	function () {
		$v = get_option( 'sa_version' );
		if ( $v && sa_version() !== $v && current_user_can( 'edit_theme_options' ) && ! wp_doing_ajax() ) {
			sa_sync();
			update_option( 'sa_flush', 1 );
		}
		if ( get_option( 'sa_flush' ) && ! wp_doing_ajax() ) {
			delete_option( 'sa_flush' );
			flush_rewrite_rules();
		}
	}
);

/*
 * Tras subir una versión, Yoast deja fuera del mapa del sitio algunas páginas creadas o cambiadas
 * en esa misma carga. Se vuelven a guardar en una carga posterior, y el panel se recarga solo una vez.
 */
add_action(
	'admin_init',
	function () {
		if ( ! get_option( 'sa_resave' ) || wp_doing_ajax() || ! current_user_can( 'unfiltered_html' ) ) {
			return;
		}
		if ( empty( $GLOBALS['sa_resave_now'] ) ) {
			// Recién sincronizado: se recarga para hacerlo en otra petición.
			if ( isset( $_SERVER['REQUEST_METHOD'], $_SERVER['REQUEST_URI'] ) && 'GET' === $_SERVER['REQUEST_METHOD'] && ! headers_sent() ) {
				wp_safe_redirect( esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) ) );
				exit;
			}
			return;
		}
		delete_option( 'sa_resave' );
		foreach ( sa_page_ids( true ) as $id ) {
			if ( 'publish' !== get_post_status( $id ) ) {
				continue;
			}
			$same = sa_hash( $id ) === get_post_meta( $id, '_sa_hash', true );
			wp_update_post( array( 'ID' => $id ) );
			clean_post_cache( $id );
			if ( $same ) {
				update_post_meta( $id, '_sa_hash', sa_hash( $id ) );
			}
		}
	},
	100
);
// Solo cuenta lo que ya estaba pendiente al empezar la carga.
add_action(
	'admin_init',
	function () {
		$GLOBALS['sa_resave_now'] = (bool) get_option( 'sa_resave' );
	},
	1
);

/* ---------- Pantalla Apariencia > Solve Avenue ---------- */

add_action(
	'admin_menu',
	function () {
		add_theme_page( 'Solve Avenue', 'Solve Avenue', 'edit_theme_options', 'solve-avenue', 'sa_admin_page' );
	}
);

add_action(
	'admin_notices',
	function () {
		if ( ! get_option( 'sa_version' ) && current_user_can( 'edit_theme_options' ) ) {
			echo '<div class="notice notice-warning"><p>Solve Avenue no ha creado sus páginas porque esta web ya tiene contenido. <a href="' . esc_url( admin_url( 'themes.php?page=solve-avenue' ) ) . '">Elegir qué hacer</a></p></div>';
		}
	}
);

function sa_admin_page() {
	if ( ! current_user_can( 'edit_theme_options' ) ) {
		return;
	}
	$msg = '';
	if ( isset( $_POST['sa_do'] ) && check_admin_referer( 'sa_admin' ) ) {
		$do = sanitize_key( $_POST['sa_do'] );
		if ( 'pages' === $do ) {
			$r   = sa_sync();
			$msg = sprintf( 'Páginas nuevas: %d. Actualizadas: %d. Editadas por ti y sin tocar: %d.', $r['new'], $r['updated'], $r['kept'] );
		} elseif ( 'front' === $do ) {
			sa_set_front();
			$msg = 'La portada de Solve Avenue es ahora la página de inicio.';
		} elseif ( 'ads' === $do ) {
			$ads = isset( $_POST['sa_adsense'] ) ? trim( sanitize_text_field( wp_unslash( $_POST['sa_adsense'] ) ) ) : '';
			if ( '' === $ads || preg_match( '/^ca-pub-\d{10,20}$/', $ads ) ) {
				update_option( 'sa_adsense', $ads );
				$msg = 'Guardado.';
			} else {
				$msg = 'Ese código no parece de AdSense. Debe ser como ca-pub-1234567890123456.';
			}
		}
	}
	echo '<div class="wrap"><h1>Solve Avenue</h1>';
	if ( $msg ) {
		echo '<div class="notice notice-info"><p>' . esc_html( $msg ) . '</p></div>';
	}
	$form = function ( $do, $label, $inner = '' ) {
		echo '<form method="post" style="margin:12px 0 28px">';
		wp_nonce_field( 'sa_admin' );
		echo $inner; // phpcs:ignore -- HTML fijo, ya escapado.
		echo '<button class="button button-primary" name="sa_do" value="' . esc_attr( $do ) . '">' . esc_html( $label ) . '</button></form>';
	};
	echo '<h2>Páginas</h2><p>Crea las páginas que falten y actualiza las que no hayas editado. Nunca cambia un texto tuyo.</p>';
	$form( 'pages', 'Crear o actualizar páginas' );
	echo '<h2>Página de inicio</h2><p>Pone la portada en inglés como inicio de la web. Sustituye a la página de inicio que tengas ahora.</p>';
	$form( 'front', 'Usar la portada de Solve Avenue' );
	echo '<h2>AdSense</h2><p>Escribe tu código cuando Google apruebe la web. Los anuncios automáticos no se cargan en las páginas de calma ni en «Qué digo cuando…».</p>';
	$form( 'ads', 'Guardar', '<p><input class="regular-text" name="sa_adsense" placeholder="ca-pub-…" value="' . esc_attr( get_option( 'sa_adsense', '' ) ) . '"></p>' );
	echo '</div>';
}

/* ---------- Título y descripción para Google ---------- */

function sa_seo_plugin() {
	return defined( 'WPSEO_VERSION' ) || class_exists( 'RankMath' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' );
}

add_filter(
	'pre_get_document_title',
	function ( $title ) {
		$t = sa_current_key() && ! sa_seo_plugin() ? get_post_meta( get_queried_object_id(), '_sa_title', true ) : '';
		return $t ? esc_html( $t ) : $title;
	}
);

add_filter(
	'language_attributes',
	function ( $out ) {
		return is_admin() ? $out : preg_replace( '/lang="[^"]*"/', 'lang="' . sa_lang() . '"', $out );
	}
);

add_action(
	'wp_head',
	function () {
		$key = sa_current_key();
		if ( ! $key ) {
			return;
		}
		$id = get_queried_object_id();
		$k  = substr( $key, 3 );
		$man = sa_json( 'manifest' );
		$two = isset( $man[ 'en-' . $k ], $man[ 'es-' . $k ] ); // Algunas páginas existen en un solo idioma.
		foreach ( $two ? array( 'en' => 'en', 'es' => 'es', 'x-default' => 'en' ) : array() as $tag => $l ) {
			echo '<link rel="alternate" hreflang="' . esc_attr( $tag ) . '" href="' . esc_url( sa_url( $l . '-' . $k ) ) . '">' . "\n";
		}
		$desc = get_post_meta( $id, '_sa_desc', true );
		if ( ! sa_seo_plugin() ) {
			echo '<meta name="description" content="' . esc_attr( $desc ) . '">' . "\n";
			echo '<meta property="og:title" content="' . esc_attr( get_post_meta( $id, '_sa_title', true ) ) . '">' . "\n";
			echo '<meta property="og:description" content="' . esc_attr( $desc ) . '">' . "\n";
			echo '<meta property="og:url" content="' . esc_url( get_permalink( $id ) ) . '">' . "\n";
		}
		if ( isset( $man[ $key ] ) && 'tool' === $man[ $key ]['type'] ) {
			$ld = array(
				'@context'            => 'https://schema.org',
				'@type'               => 'WebApplication',
				'name'                => get_post_field( 'post_title', $id ),
				'description'         => $desc,
				'url'                 => get_permalink( $id ),
				'inLanguage'          => substr( $key, 0, 2 ),
				'applicationCategory' => 'UtilitiesApplication',
				'operatingSystem'     => 'Any',
				'offers'              => array( '@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'USD' ),
			);
			echo '<script type="application/ld+json">' . wp_json_encode( $ld, JSON_HEX_TAG | JSON_UNESCAPED_UNICODE ) . '</script>' . "\n";
		}
	},
	2
);

// Casilla para cambiar título y descripción cuando no hay plugin de SEO.
add_action(
	'add_meta_boxes_page',
	function ( $post ) {
		if ( ! sa_seo_plugin() && get_post_meta( $post->ID, '_sa_key', true ) ) {
			add_meta_box( 'sa_seo', 'Así sale en Google', 'sa_seo_box', 'page', 'normal', 'high' );
		}
	}
);

function sa_seo_box( $post ) {
	wp_nonce_field( 'sa_seo_box', 'sa_seo_nonce' );
	echo '<p><label for="sa_title"><strong>Título</strong> (hasta 60 caracteres)</label><br><input id="sa_title" name="sa_title" class="widefat" value="' . esc_attr( get_post_meta( $post->ID, '_sa_title', true ) ) . '"></p>';
	echo '<p><label for="sa_desc"><strong>Descripción</strong> (hasta 155 caracteres)</label><br><textarea id="sa_desc" name="sa_desc" class="widefat" rows="3">' . esc_textarea( get_post_meta( $post->ID, '_sa_desc', true ) ) . '</textarea></p>';
}

add_action(
	'save_post_page',
	function ( $id ) {
		if ( ! isset( $_POST['sa_seo_nonce'], $_POST['sa_title'], $_POST['sa_desc'] ) || ! wp_verify_nonce( sanitize_key( $_POST['sa_seo_nonce'] ), 'sa_seo_box' ) || ! current_user_can( 'edit_post', $id ) || wp_is_post_autosave( $id ) ) {
			return;
		}
		update_post_meta( $id, '_sa_title', sanitize_text_field( $_POST['sa_title'] ) );
		update_post_meta( $id, '_sa_desc', sanitize_text_field( $_POST['sa_desc'] ) );
	}
);

/* ---------- Diseño ---------- */

add_action(
	'after_setup_theme',
	function () {
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'automatic-feed-links' );
		add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
		add_post_type_support( 'page', 'excerpt' );
		register_nav_menus( array( 'footer-en' => 'Pie de página (inglés)', 'footer-es' => 'Pie de página (español)' ) );
	}
);

// El tema no usa los emojis de WordPress: fuera, para que las páginas carguen antes.
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
add_action(
	'wp_head',
	function () {
		echo '<link rel="preload" as="font" type="font/woff2" href="' . esc_url( get_template_directory_uri() . '/assets/fonts/hg-latin.woff2' ) . '" crossorigin>' . "\n";
	},
	1
);

add_action(
	'wp_enqueue_scripts',
	function () {
		$dir = get_template_directory_uri() . '/assets/';
		$v   = sa_version();
		// El estilo va dentro de la página y la letra sale del propio sitio: nada bloquea el primer pintado.
		wp_register_style( 'sa-site', false, array(), $v );
		wp_enqueue_style( 'sa-site' );
		$css = file_get_contents( get_template_directory() . '/assets/site.css' ); // phpcs:ignore
		wp_add_inline_style( 'sa-site', str_replace( 'url(fonts/', 'url(' . $dir . 'fonts/', $css ) );
		if ( ! sa_current_key() ) {
			return;
		}
		$deps = array();
		$files = array_merge( array( 'content', 'topics', 'icons', 'estate', 'render', 'base' ), sa_json( 'scripts' )[ substr( sa_current_key(), 3 ) ] ?? array() ); // Cada página carga solo las herramientas de su casa.
		foreach ( $files as $f ) {
			wp_enqueue_script( 'sa-' . $f, $dir . $f . '.js', $deps, $v, true );
			$deps = array( 'sa-' . $f );
		}
		$urls = array();
		foreach ( array_keys( sa_json( 'manifest' ) ) as $k ) {
			$urls[ $k ] = sa_url( $k );
		}
		$boot = 'SV.root=' . wp_json_encode( $dir ) . ';(function(u){SV.start(' . wp_json_encode( sa_lang() ) . ',function(i,l){return u[(l||' . wp_json_encode( sa_lang() ) . ')+"-"+(i||"home")]})})(' . wp_json_encode( $urls ) . ');';
		wp_add_inline_script( 'sa-' . end( $files ), $boot );
	}
);

function sa_no_ads() {
	$key = sa_current_key();
	$man = sa_json( 'manifest' );
	return $key && ! empty( $man[ $key ]['noads'] );
}

add_filter(
	'body_class',
	function ( $c ) {
		if ( sa_no_ads() ) {
			$c[] = 'sa-no-ads';
		}
		return $c;
	}
);

add_action(
	'wp_head',
	function () {
		$ads = get_option( 'sa_adsense', '' );
		if ( $ads && is_page() && ! sa_no_ads() ) { // Nunca en errores, búsquedas ni archivos: ahí no hay contenido propio.
			echo '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' . esc_attr( $ads ) . '" crossorigin="anonymous"></script>' . "\n"; // phpcs:ignore
		}
	}
);

/* ---------- AdSense ---------- */

// ads.txt se sirve solo cuando hay código de AdSense guardado. Un archivo ads.txt real en la raíz tiene preferencia.
add_action(
	'init',
	function () {
		$ads  = get_option( 'sa_adsense', '' );
		$path = isset( $_SERVER['REQUEST_URI'] ) ? wp_parse_url( esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) ), PHP_URL_PATH ) : '';
		if ( $ads && '/ads.txt' === $path ) {
			header( 'Content-Type: text/plain; charset=utf-8' );
			echo 'google.com, ' . esc_html( str_replace( 'ca-', '', $ads ) ) . ", DIRECT, f08c47fec0942fa0\n";
			exit;
		}
	}
);

// Con el código puesto, la política de privacidad cambia sola su apartado de cookies y publicidad.
add_filter(
	'the_content',
	function ( $c ) {
		if ( ! get_option( 'sa_adsense', '' ) || ! is_page( array( 'privacy-policy', 'politica-de-privacidad', 'cookie-policy', 'politica-de-cookies' ) ) ) {
			return $c;
		}
		$es      = is_page( array( 'politica-de-privacidad', 'politica-de-cookies' ) );
		$cookies = is_page( array( 'cookie-policy', 'politica-de-cookies' ) );
		$head    = $cookies ? ( $es ? 'Cookies de publicidad' : 'Advertising cookies' ) : ( $es ? 'Cookies y publicidad' : 'Cookies and advertising' );
		$body = $es
			? '<p>Este sitio muestra anuncios de Google AdSense. Terceros proveedores, incluido Google, usan cookies para mostrar anuncios según tus visitas anteriores a esta u otras webs. Las cookies publicitarias permiten a Google y a sus socios mostrarte anuncios basados en tu visita a este sitio y a otros. Al servir anuncios, terceros pueden colocar y leer cookies en tu navegador o usar balizas web, direcciones IP u otros identificadores.</p><p>Puedes desactivar la publicidad personalizada en la <a href="https://myadcenter.google.com/">Mi centro de anuncios</a> o en <a href="https://www.aboutads.info">aboutads.info</a>. Más información en <a href="https://policies.google.com/technologies/ads">cómo usa Google las cookies en publicidad</a>. Donde la ley lo exige, pedimos antes tu consentimiento.</p><p>Las herramientas de calma y «Qué digo cuando…» no llevan anuncios.</p>'
			: '<p>This site shows ads from Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Advertising cookies enable Google and its partners to serve ads to you based on your visit to this site and/or other sites. When ads are served, third parties may place and read cookies on your browser, or use web beacons, IP addresses or other identifiers.</p><p>You can opt out of personalized advertising in <a href="https://myadcenter.google.com/">My Ad Center</a> or at <a href="https://www.aboutads.info">aboutads.info</a>. See also <a href="https://policies.google.com/technologies/ads">how Google uses cookies in advertising</a>. Where the law requires it, we ask for your consent first.</p><p>The calm tools and "What do I say when" carry no ads.</p>';
		return preg_replace( '#(<h2[^>]*>\s*' . preg_quote( $head, '#' ) . '\s*</h2>).*?(?=(<!--[^>]*-->\s*)?<h2)#s', '$1' . $body, $c, 1 );
	},
	20
);

// Una sola vez: avisa en privacidad y cookies de que habrá anuncios de Google y aclara qué guardan las herramientas de calma. Solo cambia ese apartado.
add_action(
	'admin_init',
	function () {
		if ( get_option( 'sa_ads_text' ) || ! current_user_can( 'edit_theme_options' ) || wp_doing_ajax() ) {
			return;
		}
		$ids  = sa_page_ids();
		$para = function ( $t ) {
			return '<!-- wp:paragraph -->' . "\n" . '<p>' . $t . '</p>' . "\n" . '<!-- /wp:paragraph -->' . "\n\n";
		};
		$es = array(
			'De momento esta web no muestra anuncios y no instala cookies publicitarias. En adelante mostrará anuncios de Google AdSense. Cuando los muestre, terceros proveedores, incluido Google, usarán cookies para mostrar anuncios según tus visitas anteriores a esta y a otras webs.',
			'Puedes ver <a href="https://policies.google.com/technologies/ads">cómo usa Google las cookies en publicidad</a> y gestionar o desactivar la publicidad personalizada en <a href="https://myadcenter.google.com/">Mi centro de anuncios</a>. Antes de mostrar anuncios se pedirá tu consentimiento donde la ley lo exija.',
		);
		$en = array(
			'At the moment this site shows no ads and sets no advertising cookies. It will show ads from Google AdSense. When it does, third party vendors, including Google, will use cookies to serve ads based on your prior visits to this and other websites.',
			'See <a href="https://policies.google.com/technologies/ads">how Google uses cookies in advertising</a>, and manage or turn off personalized ads in <a href="https://myadcenter.google.com/">My Ad Center</a>. Where the law requires it, you will be asked for consent before any ad is shown.',
		);
		$es_priv = array(
			'Uso Google Analytics solo si lo aceptas en el aviso de cookies: entonces Google instala sus cookies _ga y recibe las páginas que visitas, el tipo de navegador y de aparato y una ubicación aproximada, y puede tratar estos datos en Estados Unidos. La base legal es tu consentimiento, que puedes retirar cuando quieras con «Ajustes de cookies», al pie de cualquier página. Las herramientas de calma solo guardan en tu navegador los días en que las has usado y las frases que decidas guardar, nunca lo que escribes. Más detalle en la <a href="' . esc_url( sa_url( 'es-cookies' ) ) . '">política de cookies</a>.',
		);
		$en_priv = array(
			'I use Google Analytics only if you accept it in the cookie notice: Google then sets its _ga cookies and receives the pages you visit, your browser and device type and an approximate location, and may process this in the United States. The legal basis is your consent, which you can withdraw at any time with "Cookie settings" at the bottom of any page. The calm tools only keep in your browser the days you used them and the phrases you choose to save, never what you write. Details in our <a href="' . esc_url( sa_url( 'en-cookies' ) ) . '">cookie policy</a>.',
		);
		$pages = array(
			array( get_page_by_path( 'privacy-policy' ), 'Cookies and advertising', array_merge( $en, $en_priv ) ),
			array( get_page_by_path( 'es/politica-de-privacidad' ), 'Cookies y publicidad', array_merge( $es, $es_priv ) ),
			array( isset( $ids['en-cookies'] ) ? get_post( $ids['en-cookies'] ) : null, 'Advertising cookies', $en ),
			array( isset( $ids['es-cookies'] ) ? get_post( $ids['es-cookies'] ) : null, 'Cookies de publicidad', $es ),
		);
		foreach ( $pages as $d ) {
			list( $p, $head, $texts ) = $d;
			if ( ! $p ) {
				continue;
			}
			$clean = get_post_meta( $p->ID, '_sa_hash', true ) === sa_hash( $p->ID );
			$c     = $p->post_content;
			if ( false === strpos( $c, 'myadcenter.google.com' ) ) {
				$body = implode( '', array_map( $para, $texts ) );
				$c    = preg_replace_callback(
					'#(<h2[^>]*>\s*' . preg_quote( $head, '#' ) . '\s*</h2>(\s*<!--\s*/wp:heading\s*-->)?\s*).*?(?=(<!--\s*wp:heading[^>]*-->\s*)?<h2|$)#s',
					function ( $m ) use ( $body ) {
						return $m[1] . $body;
					},
					$c,
					1
				);
				$c = preg_replace( '#(Last updated: |Última actualización: )[^<]+#u', '${1}' . ( false !== strpos( $head, 'Cookies y' ) ? '26 de diciembre de 2026' : 'December 26, 2026' ), $c );
			}
			if ( false === strpos( $c, 'nunca.' ) ) {
				$c = str_replace( '(herramientas de calma).</p>', '(herramientas de calma). En las de calma solo se guardan los días en que las has usado y las frases que decidas guardar. Lo que escribes en la carta o al desahogarte no se guarda nunca.</p>', $c );
			}
			if ( false === strpos( $c, 'is never saved' ) ) {
				$c = str_replace( '(calm tools).</p>', '(calm tools). The calm tools only keep the days you used them and the phrases you choose to save. What you write in the letter or when venting is never saved.</p>', $c );
			}
			if ( $c !== $p->post_content ) {
				wp_update_post( wp_slash( array( 'ID' => $p->ID, 'post_content' => $c ) ) );
				if ( $clean ) {
					update_post_meta( $p->ID, '_sa_hash', sa_hash( $p->ID ) );
				}
			}
		}
		// El título en inglés de la página del autor se había quedado en español.
		if ( isset( $ids['en-about'] ) && 'About me' !== get_the_title( $ids['en-about'] ) && false !== stripos( get_the_title( $ids['en-about'] ), 'sobre' ) ) {
			wp_update_post( array( 'ID' => $ids['en-about'], 'post_title' => 'About me' ) );
		}
		update_option( 'sa_ads_text', 1 );
	},
	30
);

// Los enlaces {{u:...}} escritos dentro del texto de una página se resuelven al mostrarla.
add_filter(
	'the_content',
	function ( $c ) {
		return false === strpos( $c, '{{u:' ) ? $c : sa_fill( $c );
	},
	9
);

// La página inglesa del autor tenía la dirección en español. Se cambia una vez y la antigua redirige.
add_action(
	'admin_init',
	function () {
		if ( get_option( 'sa_about_slug' ) || ! current_user_can( 'edit_theme_options' ) || wp_doing_ajax() ) {
			return;
		}
		$ids = sa_page_ids();
		if ( isset( $ids['en-about'] ) && 'acerca-de' === get_post_field( 'post_name', $ids['en-about'] ) ) {
			wp_update_post( array( 'ID' => $ids['en-about'], 'post_name' => 'about-me' ) );
		}
		update_option( 'sa_about_slug', 1 );
	},
	31
);
add_action(
	'template_redirect',
	function () {
		if ( is_404() && isset( $_SERVER['REQUEST_URI'] ) && '/acerca-de/' === wp_parse_url( esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) ), PHP_URL_PATH ) ) {
			wp_safe_redirect( sa_url( 'en-about' ), 301 );
			exit;
		}
	},
	1
);

// Una sola vez: «Sobre mí» se había tocado a mano y la actualización normal no la pisa. Se pone el texto nuevo (WordPress guarda la versión anterior en revisiones).
add_action(
	'admin_init',
	function () {
		if ( get_option( 'sa_about_v2' ) || ! current_user_can( 'edit_theme_options' ) || wp_doing_ajax() ) {
			return;
		}
		$ids = sa_page_ids();
		$man = sa_json( 'manifest' );
		foreach ( array( 'en-about', 'es-about' ) as $key ) {
			if ( ! isset( $ids[ $key ], $man[ $key ] ) ) {
				return;
			}
			wp_update_post( wp_slash( array( 'ID' => $ids[ $key ], 'post_content' => $man[ $key ]['content'] ) ) );
			clean_post_cache( $ids[ $key ] );
			update_post_meta( $ids[ $key ], '_sa_hash', sa_hash( $ids[ $key ] ) );
		}
		update_option( 'sa_about_v2', 1 );
	},
	32
);

// Una sola vez: la web habla en primera persona («yo»), también en privacidad y aviso legal.
add_action(
	'admin_init',
	function () {
		if ( get_option( 'sa_yo' ) || ! current_user_can( 'edit_theme_options' ) || wp_doing_ajax() ) {
			return;
		}
		$map = array(
			'is not sent to us' => 'is not sent to me',
			'Data our providers receive' => 'Data my providers receive',
			'If you write to us' => 'If you write to me',
			'If you email us' => 'If you email me',
			'contact page, we receive' => 'contact page, I receive',
			'We use it only to answer you' => 'I use it only to answer you',
			'we keep it in our mailbox only as long as we need it' => 'I keep it in my mailbox only as long as I need it',
			'Ask us and we will delete it' => 'Ask me and I will delete it',
			'through our hosting' => 'through my hosting',
			'We use Google Analytics' => 'I use Google Analytics',
			'Details in our ' => 'Details in my ',
			'We rely on our legitimate' => 'I rely on my legitimate',
			'when you write to us' => 'when you write to me',
			'including others we run' => 'including others I run',
			'We may change or remove tools, and we cannot' => 'I may change or remove tools, and I cannot',
			'no se nos envía' => 'no se me envía',
			'nuestros proveedores' => 'mis proveedores',
			'Si nos escribes' => 'Si me escribes',
			'contacto, recibimos' => 'contacto, recibo',
			'Usamos tu correo' => 'Uso tu correo',
			'Lo usamos solo' => 'Lo uso solo',
			'lo guardamos en nuestro buzón' => 'lo guardo en mi buzón',
			'Si nos lo pides, lo borramos' => 'Si me lo pides, lo borro',
			'Usamos Google Analytics' => 'Uso Google Analytics',
			'Tratamos estos datos por nuestro' => 'Trato estos datos por mi',
			'cuando nos escribes' => 'cuando me escribes',
			'otras nuestras' => 'otras mías',
			'Podemos cambiar o retirar herramientas y no garantizamos' => 'Puedo cambiar o retirar herramientas y no garantizo',
		);
		foreach ( array( 'privacy-policy', 'es/politica-de-privacidad', 'terms-and-contact', 'es/aviso-legal-y-contacto' ) as $path ) {
			$p = get_page_by_path( $path );
			if ( ! $p ) {
				continue;
			}
			$c = strtr( $p->post_content, $map );
			if ( $c !== $p->post_content ) {
				wp_update_post( wp_slash( array( 'ID' => $p->ID, 'post_content' => $c ) ) );
			}
		}
		update_option( 'sa_yo', 1 );
	},
	33
);

// Este tema no tiene entradas: los archivos vacíos (categorías, etiquetas, fechas, autor) dan error 404.
add_action(
	'template_redirect',
	function () {
		if ( is_archive() && ! have_posts() ) {
			global $wp_query;
			$wp_query->set_404();
			status_header( 404 );
			nocache_headers();
		}
	}
);

/* ---------- Textos legales ---------- */

// Los cinco enlaces del pie, siempre en el mismo orden. El aviso legal y la privacidad son páginas de la web, no del tema.
function sa_legal_links( $lang ) {
	$es    = 'es' === $lang;
	$ids   = sa_page_ids();
	$links = array();
	$theme = function ( $key, $label ) use ( $ids, &$links ) {
		if ( isset( $ids[ $key ] ) && 'publish' === get_post_status( $ids[ $key ] ) ) {
			$links[ get_permalink( $ids[ $key ] ) ] = $label;
		}
	};
	$own   = function ( $path, $label ) use ( &$links ) {
		$p = get_page_by_path( $path );
		if ( $p && 'publish' === $p->post_status ) {
			$links[ get_permalink( $p ) ] = $label;
		}
	};
	$theme( $lang . '-about', $es ? 'Sobre mí' : 'About me' );
	$theme( $lang . '-method', $es ? 'Cómo compruebo los datos' : 'How I check the data' );
	$theme( $lang . '-contact', $es ? 'Contacto' : 'Contact' );
	$own( $es ? 'es/aviso-legal-y-contacto' : 'terms-and-contact', $es ? 'Aviso legal' : 'Legal notice' );
	$own( $es ? 'es/politica-de-privacidad' : 'privacy-policy', $es ? 'Privacidad' : 'Privacy' );
	$theme( $lang . '-cookies', 'Cookies' );
	echo '<nav><ul class="footlinks">';
	foreach ( $links as $url => $label ) {
		echo '<li><a href="' . esc_url( $url ) . '">' . esc_html( $label ) . '</a></li>';
	}
	echo '</ul></nav>';
}

// Una sola vez: el aviso legal llevaba el contacto dentro. Se cambia ese apartado por los datos del titular; el resto no se toca.
add_action(
	'admin_init',
	function () {
		if ( get_option( 'sa_legal' ) || ! current_user_can( 'edit_theme_options' ) || wp_doing_ajax() ) {
			return;
		}
		$mail  = '<a href="mailto:contact@solveavenue.com">contact@solveavenue.com</a>';
		$pages = array(
			'terms-and-contact'          => array( 'Contact', 'Legal notice and terms', 'Site owner', 'The website solveavenue.com belongs to Jorge Alonso, who is responsible for its content. Email: ' . $mail . '.' ),
			'es/aviso-legal-y-contacto' => array( 'Contacto', 'Aviso legal', 'Titular de la web', 'El titular de la web solveavenue.com y responsable de su contenido es Jorge Alonso. Correo: ' . $mail . '.' ),
		);
		foreach ( $pages as $path => $d ) {
			$p = get_page_by_path( $path );
			if ( ! $p ) {
				continue;
			}
			$new = '<!-- wp:heading -->' . "\n" . '<h2 class="wp-block-heading">' . $d[2] . '</h2>' . "\n" . '<!-- /wp:heading -->' . "\n\n" . '<!-- wp:paragraph -->' . "\n" . '<p>' . $d[3] . '</p>' . "\n" . '<!-- /wp:paragraph -->' . "\n\n";
			$c   = preg_replace( '#(<!--\s*wp:heading[^>]*-->\s*)?<h2[^>]*>\s*' . $d[0] . '\s*</h2>.*?(?=(<!--\s*wp:heading[^>]*-->\s*)?<h2)#s', $new, $p->post_content, 1, $n );
			if ( $n ) {
				$c = str_replace( array( 'December 25, 2026', '25 de diciembre de 2026' ), array( 'December 26, 2026', '26 de diciembre de 2026' ), $c );
				wp_update_post( wp_slash( array( 'ID' => $p->ID, 'post_content' => $c, 'post_title' => $d[1] ) ) );
			}
		}
		update_option( 'sa_legal', 1 );
	},
	20
);

// Una sola vez: añade el domicilio (localidad) del titular al aviso legal, sin tocar el resto.
add_action(
	'admin_init',
	function () {
		if ( get_option( 'sa_town' ) || ! current_user_can( 'edit_theme_options' ) || wp_doing_ajax() ) {
			return;
		}
		$pages = array(
			'terms-and-contact'          => array( 'who is responsible for its content.', 'who is responsible for its content and lives in Getafe (Madrid), Spain.' ),
			'es/aviso-legal-y-contacto' => array( 'responsable de su contenido es Jorge Alonso.', 'responsable de su contenido es Jorge Alonso, con domicilio en Getafe (Madrid), España.' ),
		);
		foreach ( $pages as $path => $d ) {
			$p = get_page_by_path( $path );
			if ( $p && false !== strpos( $p->post_content, $d[0] ) ) {
				wp_update_post( wp_slash( array( 'ID' => $p->ID, 'post_content' => str_replace( $d[0], $d[1], $p->post_content ) ) ) );
			}
		}
		update_option( 'sa_town', 1 );
	},
	35
);

// IndexNow (Bing y otros): el archivo con la clave que demuestra que la web es nuestra. La clave es pública.
define( 'SA_INDEXNOW', '2184a54ed3c4c427c9df14ca88b5b1f6' );
add_action(
	'init',
	function () {
		$path = isset( $_SERVER['REQUEST_URI'] ) ? (string) wp_parse_url( esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) ), PHP_URL_PATH ) : '';
		if ( (string) wp_parse_url( home_url( '/' . SA_INDEXNOW . '.txt' ), PHP_URL_PATH ) === $path ) {
			status_header( 200 );
			header( 'Content-Type: text/plain; charset=UTF-8' );
			echo SA_INDEXNOW;
			exit;
		}
	},
	0
);

/* ---------- Peticiones desde Contacto ---------- */

// Formulario propio, sin JavaScript, sin cookies y sin servicios de terceros. El mensaje sale por correo y no se guarda en la web.
function sa_form_html( $es ) {
	$sent = isset( $_GET['sa_sent'] ) ? sanitize_key( $_GET['sa_sent'] ) : ''; // phpcs:ignore -- solo elige qué aviso se enseña.
	$t    = $es
		? array( 'Pide una herramienta', '¿Qué problema del día a día te gustaría resolver? Leo todas las peticiones, aunque no puedo prometer que se hagan todas.', 'Qué herramienta o problema', 'Tu correo (opcional, si quieres respuesta)', 'Enviar petición', 'Uso lo que escribes solo para valorar tu idea y responderte. ', 'Política de privacidad', 'Enviado. Gracias por la idea.', 'No se ha podido enviar. Escribe a contact@solveavenue.com.', 'Espera unos minutos antes de enviar otro mensaje.', 'Escribe al menos 10 caracteres.', 'No se ha enviado: no admitimos enlaces, para frenar el spam. Quita la dirección web y vuelve a enviarlo.' )
		: array( 'Request a tool', 'What everyday problem would you like to solve? I read every request, though I cannot promise to build them all.', 'Which tool or problem', 'Your email (optional, if you want a reply)', 'Send request', 'I use what you write only to consider your idea and reply. ', 'Privacy policy', 'Sent. Thank you for the idea.', 'It could not be sent. Write to contact@solveavenue.com.', 'Please wait a few minutes before sending another message.', 'Write at least 10 characters.', 'Not sent: links are not allowed, to stop spam. Remove the web address and send it again.' );
	$note = array( '1' => $t[7], '0' => $t[8], 'wait' => $t[9], 'short' => $t[10], 'link' => $t[11] );
	$out  = '<style>.sa-form{grid-column:1/-1;max-width:640px;width:100%}.sa-form label{display:block;margin:14px 0;font-weight:600}.sa-form textarea{min-height:130px}.sa-form .sa-hp{position:absolute;left:-9999px}.sa-form small{display:block;margin-top:12px;font-size:14px}.sa-note{border:2px solid currentColor;border-radius:8px;padding:10px 14px;font-weight:600}</style>';
	$out .= '<div class="sa-form" id="sa-form"><h2>' . esc_html( $t[0] ) . '</h2><p>' . esc_html( $t[1] ) . '</p>';
	if ( isset( $note[ $sent ] ) ) {
		$out .= '<p class="sa-note" role="status">' . esc_html( $note[ $sent ] ) . '</p>';
	}
	$out .= '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="sa_contact"><input type="hidden" name="sa_lang" value="' . ( $es ? 'es' : 'en' ) . '">';
	$out .= '<label>' . esc_html( $t[2] ) . '<textarea name="sa_msg" required minlength="10" maxlength="2000"></textarea></label>';
	$out .= '<label>' . esc_html( $t[3] ) . '<input type="email" name="sa_mail" maxlength="120" autocomplete="email"></label>';
	$out .= '<div class="sa-hp" aria-hidden="true"><input type="text" name="sa_web" tabindex="-1" autocomplete="off"></div>';
	$out .= '<button class="go" type="submit">' . esc_html( $t[4] ) . '</button>';
	$out .= '<small>' . esc_html( $t[5] ) . '<a href="' . esc_url( home_url( $es ? '/es/politica-de-privacidad/' : '/privacy-policy/' ) ) . '">' . esc_html( $t[6] ) . '</a></small></form></div>';
	return $out;
}

add_filter(
	'the_content',
	function ( $c ) {
		$key = sa_current_key();
		if ( ( 'en-contact' !== $key && 'es-contact' !== $key ) || ! in_the_loop() || ! is_main_query() ) {
			return $c;
		}
		return sa_form_html( 'es-contact' === $key ) . $c;
	},
	30
);

function sa_contact_send() {
	// phpcs:disable WordPress.Security.NonceVerification -- la página va en caché y el formulario no actúa sobre ninguna cuenta.
	$es   = isset( $_POST['sa_lang'] ) && 'es' === $_POST['sa_lang'];
	$back = home_url( $es ? '/es/contacto/' : '/contact/' );
	$done = function ( $code ) use ( $back ) {
		wp_safe_redirect( add_query_arg( 'sa_sent', $code, $back ) . '#sa-form' );
		exit;
	};
	if ( ! empty( $_POST['sa_web'] ) ) {
		$done( '1' );
	}
	$msg  = isset( $_POST['sa_msg'] ) ? trim( sanitize_textarea_field( wp_unslash( $_POST['sa_msg'] ) ) ) : '';
	$mail = isset( $_POST['sa_mail'] ) ? sanitize_email( wp_unslash( $_POST['sa_mail'] ) ) : '';
	// phpcs:enable
	// Ningún enlace: es lo que traen los envíos automáticos. Se mira el texto sin limpiar para ver también el HTML.
	$raw = isset( $_POST['sa_msg'] ) ? (string) wp_unslash( $_POST['sa_msg'] ) : ''; // phpcs:ignore -- solo se examina, no se guarda ni se envía.
	if ( preg_match( '#https?:|www\.|<a[\s>]|\[url|(?<![@\w.-])[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}/#i', $raw ) ) {
		$done( 'link' );
	}
	if ( strlen( $msg ) < 10 || strlen( $msg ) > 8000 ) {
		$done( 'short' );
	}
	// Freno al spam: 3 envíos por dirección IP (cifrada) cada 10 minutos y 30 por hora en total.
	$ip    = 'sa_ip_' . wp_hash( isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '' );
	$all   = 'sa_all_' . gmdate( 'YmdH' );
	$mine  = (int) get_transient( $ip );
	$total = (int) get_transient( $all );
	if ( $mine >= 3 || $total >= 30 ) {
		$done( 'wait' );
	}
	set_transient( $ip, $mine + 1, 10 * MINUTE_IN_SECONDS );
	set_transient( $all, $total + 1, HOUR_IN_SECONDS );
	$headers = is_email( $mail ) ? array( 'Reply-To: ' . $mail ) : array();
	$body    = $msg . "\n\n---\n" . ( is_email( $mail ) ? 'Responder a: ' . $mail : 'Sin correo de respuesta' );
	$ok      = wp_mail( 'contact@solveavenue.com', '[Solve Avenue] Petición de herramienta (' . ( $es ? 'ES' : 'EN' ) . ')', $body, $headers );
	$done( $ok ? '1' : '0' );
}
add_action( 'admin_post_nopriv_sa_contact', 'sa_contact_send' );
add_action( 'admin_post_sa_contact', 'sa_contact_send' );

/* ---------- Aviso de cookies y Google Analytics ---------- */

// Site Kit sigue conectado, pero no pone su etiqueta: Analytics lo carga el aviso, y solo si la persona acepta.
// Cuando AdSense esté aprobado, sustituir por el mensaje de consentimiento certificado de Google y borrar este bloque.
add_filter( 'googlesitekit_analytics-4_tag_blocked', '__return_true' );

add_action(
	'wp_footer',
	function () {
		$ga = get_option( 'googlesitekit_analytics-4_settings' );
		$id = isset( $ga['measurementID'] ) ? $ga['measurementID'] : '';
		if ( ! preg_match( '/^G-[A-Z0-9]+$/', $id ) ) {
			return;
		}
		$es = 'es' === sa_lang();
		$t  = $es
			? array( '¿Me dejas contar tu visita? Uso cookies de Google Analytics para saber qué herramientas se usan, y solo si aceptas.', 'Aceptar', 'Rechazar', 'Política de cookies', 'Ajustes de cookies' )
			: array( 'May I count your visit? I use Google Analytics cookies to learn which tools get used, and only if you accept.', 'Accept', 'Reject', 'Cookie policy', 'Cookie settings' );
		?>
<style>.sa-cc{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:center;background:#fff;color:#17211c;border-top:2px solid #17211c;padding:10px 16px;font-size:15px;line-height:1.4}.sa-cc[hidden]{display:none}.sa-cc p{margin:0;max-width:640px}.sa-cc a{color:#17211c}.sa-cc div{display:flex;gap:10px}.sa-cc button{min-width:120px;min-height:44px;background:#17211c;color:#fff;border:1px solid #17211c}.sa-cset{background:none;border:0;padding:0;min-height:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}</style>
<div class="sa-cc" id="sa-cc" role="region" aria-label="Cookies" hidden><p><?php echo esc_html( $t[0] ); ?> <a href="<?php echo esc_url( home_url( $es ? '/es/politica-de-cookies/' : '/cookie-policy/' ) ); ?>"><?php echo esc_html( $t[3] ); ?></a></p><div><button type="button" data-sa="no"><?php echo esc_html( $t[2] ); ?></button><button type="button" data-sa="yes"><?php echo esc_html( $t[1] ); ?></button></div></div>
<script>
(function(){
var ID=<?php echo wp_json_encode( $id ); ?>,ADMIN=<?php echo current_user_can( 'edit_pages' ) ? 'true' : 'false'; ?>,box=document.getElementById('sa-cc'),loaded=false;
function read(){try{var v=JSON.parse(localStorage.getItem('sa-consent'));return v&&Date.now()-v.t<31536e6?v.v:null}catch(e){return null}}
function load(){if(loaded||ADMIN)return;loaded=true;window['ga-disable-'+ID]=false;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config',ID,{allow_google_signals:false});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s)}
function wipe(){window['ga-disable-'+ID]=true;var h=location.hostname.replace(/^www\./,'');document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(n.indexOf('_ga')===0){['',';domain=.'+h,';domain='+h].forEach(function(d){document.cookie=n+'=;path=/;max-age=0'+d})}})}
function show(on){box.hidden=!on;document.body.style.paddingBottom=on?box.offsetHeight+'px':''}
box.addEventListener('click',function(e){var v=e.target.getAttribute('data-sa');if(!v)return;try{localStorage.setItem('sa-consent',JSON.stringify({v:v,t:Date.now()}))}catch(x){}show(false);if(v==='yes'){load()}else{wipe();if(loaded)location.reload()}});
var links=document.querySelector('.footlinks');
if(links){var li=document.createElement('li'),b=document.createElement('button');b.type='button';b.className='sa-cset';b.textContent=<?php echo wp_json_encode( $t[4] ); ?>;b.onclick=function(){show(true)};li.appendChild(b);links.appendChild(li)}
var c=read();if(c==='yes')load();else if(c!=='no')show(true);
})();
</script>
		<?php
	},
	5
);

// Sin aceptación tampoco se abre conexión con Google Tag Manager.
add_filter(
	'wp_resource_hints',
	function ( $urls ) {
		return array_filter(
			$urls,
			function ( $u ) {
				$href = is_array( $u ) ? ( isset( $u['href'] ) ? $u['href'] : '' ) : $u;
				return false === strpos( $href, 'googletagmanager' );
			}
		);
	},
	99
);

// Versión para insertar en otras webs (?embed=1): solo la calculadora, sin menú, anuncios ni Analytics.
add_action(
	'template_redirect',
	function () {
		if ( ! isset( $_GET['embed'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			return;
		}
		$key = sa_current_key();
		$id  = $key ? substr( $key, 3 ) : '';
		if ( ! in_array( $id, array( 'cuadros', 'bancal', 'pareja' ), true ) ) {
			return;
		}
		$dir   = get_template_directory_uri() . '/assets/';
		$lang  = sa_lang();
		$files = array_merge( array( 'content', 'topics', 'icons', 'estate', 'render', 'base' ), sa_json( 'scripts' )[ $id ] ?? array() );
		$urls  = array();
		foreach ( array_keys( sa_json( 'manifest' ) ) as $k ) {
			$urls[ $k ] = sa_url( $k );
		}
		$css = str_replace( 'url(fonts/', 'url(' . $dir . 'fonts/', file_get_contents( get_template_directory() . '/assets/site.css' ) ); // phpcs:ignore
		header( 'X-Robots-Tag: noindex' );
		echo '<!DOCTYPE html><html lang="' . esc_attr( $lang ) . '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">';
		echo '<title>' . esc_html( get_the_title() ) . '</title><link rel="canonical" href="' . esc_url( get_permalink() ) . '"><base target="_blank"><style>' . $css . '</style></head>'; // phpcs:ignore
		echo '<body><main class="embed"><section id="tool" class="tool" data-tool="' . esc_attr( $id ) . '"></section><p class="credit"><a href="' . esc_url( get_permalink() ) . '">Solve Avenue</a></p></main>';
		foreach ( $files as $f ) {
			echo '<script src="' . esc_url( $dir . $f . '.js?ver=' . sa_version() ) . '"></script>'; // phpcs:ignore
		}
		echo '<script>SV.embed=true;SV.root=' . wp_json_encode( $dir ) . ';document.querySelector("main").classList.add(SV.houseOf(' . wp_json_encode( $id ) . '));(function(u){SV.start(' . wp_json_encode( $lang ) . ',function(i,l){return u[(l||' . wp_json_encode( $lang ) . ')+"-"+(i||"home")]})})(' . wp_json_encode( $urls ) . ');</script></body></html>'; // phpcs:ignore
		exit;
	},
	2
);

require get_template_directory() . '/pines.php';
