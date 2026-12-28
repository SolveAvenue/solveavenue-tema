<?php
$sa_lang  = sa_lang();
$sa_parts = sa_json( 'parts-' . $sa_lang );
echo '<footer class="foot">' . sa_fill( $sa_parts['foot'] ); // phpcs:ignore -- HTML propio del tema.
sa_legal_links( $sa_lang );
echo '</footer>';
wp_footer();
?>
</body>
</html>
