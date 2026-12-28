<?php
/**
 * Lista RSS de pines para Pinterest: /?feed=pines&tablero=<tablero>
 *
 * Cada pin es una imagen de la biblioteca de medios con los campos sa_pin_link,
 * sa_pin_board y sa_pin_date (ISO 8601 con zona). Título = título de la imagen,
 * descripción = leyenda. Para añadir pines no hace falta otro ZIP:
 * POST wp-json/wp/v2/media y luego
 * POST wp-json/wp/v2/media/<id> {title, caption, meta:{sa_pin_link, sa_pin_board, sa_pin_date}}
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', function () {
	foreach ( array( 'sa_pin_id', 'sa_pin_link', 'sa_pin_board', 'sa_pin_date' ) as $key ) {
		register_post_meta( 'attachment', $key, array(
			'type'          => 'string',
			'single'        => true,
			'show_in_rest'  => true,
			'auth_callback' => function ( $allowed, $meta_key, $post_id ) {
				return current_user_can( 'edit_post', $post_id );
			},
		) );
	}
	add_feed( 'pines', 'sa_pines_feed' );
} );

/** Los pines que venían sin publicar al estrenar la lista. Se importan una sola vez. */
add_action( 'admin_init', function () {
	if ( get_option( 'sa_pines_seeded' ) || wp_doing_ajax() || ! current_user_can( 'upload_files' ) ) {
		return;
	}
	$seed = array(
		array( 'es-clavo', 'cuadros-y-decoracion', '2027-01-04T19:00:00+01:00', '/es/altura-para-colgar-cuadros/', 'Colgar cuadros sin un agujero de más', 'Pon las medidas de la pared y de los cuadros y verás a qué altura y a qué distancia va cada clavo.' ),
		array( 'en-stairs', 'picture-hanging-ideas', '2027-01-04T17:00:00+01:00', '/stairway-gallery-wall-calculator/', 'Stair frames, perfectly lined up', 'Enter your steps and frames. See which step each frame goes over and how high the nail goes above it. Free.' ),
		array( 'en-tv', 'home-height-guide', '2027-01-05T17:00:00+01:00', '/how-high-to-mount-tv-mirror-hooks-lamp/', 'Is your TV mounted too high?', 'Enter your seated eye height and TV size to get the height from the floor and where the bracket goes. Also for mirrors, hooks and lamps.' ),
		array( 'es-bancal', 'huerto-en-casa', '2027-01-06T19:00:00+01:00', '/es/plano-huerto-en-bancal/', '¿Qué cabe en tu bancal?', 'Parte de un plano hecho o toca los cuadros para diseñar tu bancal de 120 × 240 cm, 120 × 120 u otra medida. Verás cuántas plantas comprar.' ),
		array( 'en-lawn', 'lawn-care-tips', '2027-01-06T17:00:00+01:00', '/how-long-to-water-lawn/', 'Are you drowning your lawn?', 'Do the tuna can test, enter the water in each can and see how many minutes to water and on how many days.' ),
	);
	require_once ABSPATH . 'wp-admin/includes/image.php';
	$done = true;
	foreach ( $seed as $p ) {
		list( $id, $board, $date, $path, $title, $text ) = $p;
		if ( get_posts( array( 'post_type' => 'attachment', 'post_status' => 'inherit', 'meta_key' => 'sa_pin_id', 'meta_value' => $id, 'fields' => 'ids' ) ) ) {
			continue;
		}
		$src = __DIR__ . '/pines-img/' . $id . '.jpg';
		$up  = is_readable( $src ) ? wp_upload_bits( 'pin-' . $id . '.jpg', null, file_get_contents( $src ) ) : array( 'error' => 'missing' );
		if ( ! empty( $up['error'] ) ) {
			$done = false;
			continue;
		}
		$att = wp_insert_attachment( array(
			'post_title'     => $title,
			'post_excerpt'   => $text,
			'post_mime_type' => 'image/jpeg',
			'meta_input'     => array(
				'sa_pin_id'    => $id,
				'sa_pin_board' => $board,
				'sa_pin_date'  => $date,
				'sa_pin_link'  => home_url( $path ) . '?utm_source=pinterest&utm_medium=social',
			),
		), $up['file'] );
		wp_update_attachment_metadata( $att, wp_generate_attachment_metadata( $att, $up['file'] ) );
	}
	if ( $done ) {
		update_option( 'sa_pines_seeded', 1 );
	}
} );

/** Pines ya liberados: como mucho dos al día (hora de Madrid); los que sobran pasan al día siguiente. */
function sa_pines_due() {
	$ids  = get_posts( array( 'post_type' => 'attachment', 'post_status' => 'inherit', 'meta_key' => 'sa_pin_date', 'posts_per_page' => -1, 'fields' => 'ids' ) );
	$pins = array();
	foreach ( $ids as $id ) {
		$time = strtotime( (string) get_post_meta( $id, 'sa_pin_date', true ) );
		if ( $time && get_post_meta( $id, 'sa_pin_link', true ) ) {
			$pins[ $id ] = $time;
		}
	}
	asort( $pins );
	$zone = new DateTimeZone( 'Europe/Madrid' );
	$used = array();
	$due  = array();
	foreach ( $pins as $id => $time ) {
		$when = ( new DateTime( '@' . $time ) )->setTimezone( $zone );
		while ( ( $used[ $when->format( 'Y-m-d' ) ] ?? 0 ) >= 2 ) {
			$when->modify( '+1 day' );
		}
		$day          = $when->format( 'Y-m-d' );
		$used[ $day ] = ( $used[ $day ] ?? 0 ) + 1;
		if ( $when->getTimestamp() <= time() ) {
			$due[ $id ] = $when->getTimestamp();
		}
	}
	arsort( $due );
	return $due;
}

function sa_pines_feed() {
	$board = isset( $_GET['tablero'] ) ? sanitize_title( wp_unslash( $_GET['tablero'] ) ) : '';
	status_header( 200 );
	nocache_headers();
	do_action( 'litespeed_control_set_nocache', 'pines feed' );
	header( 'Content-Type: application/rss+xml; charset=UTF-8' );
	$x = function ( $s ) {
		return htmlspecialchars( html_entity_decode( $s, ENT_QUOTES, 'UTF-8' ), ENT_XML1 | ENT_QUOTES, 'UTF-8' );
	};
	echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
	echo '<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/"><channel>';
	echo '<title>' . $x( 'Solve Avenue pins' . ( $board ? ': ' . $board : '' ) ) . '</title>';
	echo '<link>' . $x( home_url( '/' ) ) . '</link><description>Solve Avenue tools</description>';
	foreach ( sa_pines_due() as $id => $time ) {
		if ( $board && get_post_meta( $id, 'sa_pin_board', true ) !== $board ) {
			continue;
		}
		$img  = wp_get_attachment_url( $id );
		$file = get_attached_file( $id );
		$type = get_post_mime_type( $id );
		$link = get_post_meta( $id, 'sa_pin_link', true );
		echo '<item><title>' . $x( get_post_field( 'post_title', $id ) ) . '</title>';
		echo '<link>' . $x( $link ) . '</link>';
		echo '<guid isPermaLink="false">sa-pin-' . (int) $id . '</guid>';
		echo '<pubDate>' . gmdate( 'r', $time ) . '</pubDate>';
		echo '<description>' . $x( get_post_field( 'post_excerpt', $id ) ) . '</description>';
		echo '<enclosure url="' . $x( $img ) . '" length="' . (int) ( $file && is_file( $file ) ? filesize( $file ) : 0 ) . '" type="' . $x( $type ) . '"/>';
		echo '<media:content url="' . $x( $img ) . '" type="' . $x( $type ) . '" medium="image"/></item>';
	}
	echo '</channel></rss>';
}
