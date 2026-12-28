#!/bin/sh
# Instala en WordPress la última versión del tema que haya en este repositorio. Lo lanza cron.
# Antes revisa el PHP, guarda la versión actual y, si la web no responde bien, la repone.
set -u
REPO_DIR=${REPO_DIR:-$HOME/sa-deploy}
THEMES=${THEMES:-$HOME/solveavenue.com/wp-content/themes}
SITE=${SITE:-https://solveavenue.com}
STATE=${STATE:-$HOME/sa-state}
THEME=$THEMES/solve-avenue
log() { echo "$(date '+%F %T') $*" >> "$STATE/log.txt"; }
mkdir -p "$STATE/backups" || exit 1
mkdir "$STATE/lock" 2>/dev/null || { find "$STATE" -maxdepth 1 -name lock -mmin +60 -exec rmdir {} \; ; exit 0; }
trap 'rmdir "$STATE/lock" 2>/dev/null' EXIT

cd "$REPO_DIR" || exit 1
git fetch -q origin main || { log "sin conexion con GitHub"; exit 1; }
git reset -q --hard origin/main || exit 1
NEW=$(git rev-parse HEAD:solve-avenue) || { log "no hay carpeta solve-avenue"; exit 1; }
[ "$NEW" = "$(cat "$STATE/deployed" 2>/dev/null)" ] && exit 0
[ "$NEW" = "$(cat "$STATE/bad" 2>/dev/null)" ] && exit 0

SRC=$REPO_DIR/solve-avenue
for f in style.css functions.php index.php; do [ -s "$SRC/$f" ] || { log "falta $f"; echo "$NEW" > "$STATE/bad"; exit 1; }; done
command -v php >/dev/null || { log "no hay php en la consola; no instalo nada"; exit 1; }
for f in $(find "$SRC" -name '*.php'); do
  php -l "$f" >/dev/null 2>&1 || { log "error de PHP en $f; no instalo"; echo "$NEW" > "$STATE/bad"; exit 1; }
done

healthy() {
  for p in / /es/ /picture-hanging-calculator/; do
    body=$(curl -sL --max-time 30 -w '\n%{http_code}' "$SITE$p?sa_check=$(date +%s)$$")
    [ "$(echo "$body" | tail -n 1)" = 200 ] || return 1
    echo "$body" | grep -q '</html>' || return 1
  done
}
healthy || { log "la web ya falla antes de instalar; espero"; exit 1; }

BACKUP=$STATE/backups/$(date +%Y%m%d-%H%M%S)-$$
rm -rf "$THEMES/.sa-new" "$THEMES/.sa-old"
cp -R "$SRC" "$THEMES/.sa-new" || { log "no puedo copiar"; exit 1; }
if [ -d "$THEME" ]; then cp -R "$THEME" "$BACKUP" || { log "no puedo guardar copia; no instalo"; exit 1; }; mv "$THEME" "$THEMES/.sa-old" || exit 1; fi
mv "$THEMES/.sa-new" "$THEME" || { mv "$THEMES/.sa-old" "$THEME"; log "fallo al cambiar; repuesta"; exit 1; }

if healthy; then
  echo "$NEW" > "$STATE/deployed"; rm -rf "$THEMES/.sa-old"
  command -v wp >/dev/null && wp --path="$THEMES/../.." litespeed-purge all >/dev/null 2>&1
  log "instalada $(sed -n 's/^Version: *//p' "$THEME/style.css")"
else
  rm -rf "$THEME"; mv "$THEMES/.sa-old" "$THEME"
  echo "$NEW" > "$STATE/bad"; log "la web fallaba con la version nueva; repuesta la anterior"
fi
ls -1d "$STATE"/backups/* 2>/dev/null | head -n -5 | xargs -r rm -rf
