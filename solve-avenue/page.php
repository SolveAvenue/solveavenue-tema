<?php
/** Páginas: las del tema llevan su diseño alrededor del texto editable; las demás, el diseño general. */
$sa_key  = sa_current_key();
$sa_page = $sa_key ? sa_json( $sa_key ) : array();
if ( ! $sa_page || post_password_required() ) {
	get_template_part( 'index' );
	return;
}
get_header();
the_post();
echo sa_fill( $sa_page['before'], $post ); // phpcs:ignore -- HTML propio del tema; título y resumen van escapados.
if ( trim( $post->post_content ) ) {
	echo '<div class="read wp">';
	the_content();
	echo '</div>';
}
echo sa_fill( $sa_page['after'], $post ); // phpcs:ignore
get_footer();
