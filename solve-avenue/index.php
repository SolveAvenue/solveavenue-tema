<?php
/** Entradas, archivos, páginas legales, búsquedas y error 404. */
get_header();
$sa_es    = 'es' === sa_lang();
$sa_parts = sa_json( 'parts-' . sa_lang() );
echo '<div class="band">' . sa_fill( $sa_parts['head'] ) . '<div class="intro one"><div><h1>'; // phpcs:ignore
if ( is_404() ) {
	echo 'Page not found';
} elseif ( is_singular() ) {
	single_post_title();
} elseif ( is_search() ) {
	echo esc_html( get_search_query() );
} elseif ( is_home() ) {
	echo get_option( 'page_for_posts' ) ? esc_html( get_the_title( get_option( 'page_for_posts' ) ) ) : 'Blog';
} else {
	echo wp_kses_post( get_the_archive_title() );
}
echo '</h1></div></div></div><main><div class="text">';
if ( is_404() ) {
	echo '<p>That page does not exist. <a href="' . esc_url( sa_url( 'en-home' ) ) . '">See all the tools</a>.</p><p lang="es">Esa página no existe. <a href="' . esc_url( sa_url( 'es-home' ) ) . '">Ver todas las herramientas</a>.</p>';
} elseif ( is_singular() ) {
	while ( have_posts() ) {
		the_post();
		the_content();
		wp_link_pages();
	}
} elseif ( have_posts() ) {
	while ( have_posts() ) {
		the_post();
		echo '<article><h2><a href="' . esc_url( get_permalink() ) . '">' . esc_html( get_the_title() ) . '</a></h2>';
		the_excerpt();
		echo '</article>';
	}
	the_posts_pagination();
} else {
	echo '<p>' . ( $sa_es ? 'No hay nada aquí todavía.' : 'Nothing here yet.' ) . '</p>';
}
echo '</div></main>';
get_footer();
