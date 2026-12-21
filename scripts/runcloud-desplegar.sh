#!/usr/bin/env bash
# Compila la web dentro de la versión nueva que acaba de clonar el despliegue atómico de RunCloud.
# En RunCloud > Atomic Deployment > Deployment Script, antes de «Activating the latest release»:
#   bash {RELEASEPATH}/scripts/runcloud-desplegar.sh {RELEASEPATH}
# Si algo falla, el script sale con error, RunCloud no activa la versión y la web sigue como estaba.
set -euo pipefail

cd "${1:?Falta la ruta de la versión (RELEASEPATH)}"

# Node instalado con nvm para el usuario de la web (ver DESPLIEGUE.md).
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  # shellcheck disable=SC1091
  . "$NVM_DIR/nvm.sh"
  nvm use --silent default >/dev/null || true
fi
command -v node >/dev/null || { echo "✗ No encuentro Node. Instálalo con nvm (ver DESPLIEGUE.md)."; exit 1; }
echo "Node $(node -v)"

# Credenciales de la base (D1_CUENTA, D1_BASE y D1_TOKEN), fuera del repositorio (ver DESPLIEGUE.md).
if [ -f "$HOME/.contactdpo/env" ]; then
  set -a
  # shellcheck disable=SC1091
  . "$HOME/.contactdpo/env"
  set +a
fi

# pnpm, en la versión que fija package.json («packageManager»).
export PATH="$HOME/.local/bin:$PATH"
PNPM="$(node -p "require('./package.json').packageManager")"
if [ "pnpm@$(pnpm -v 2>/dev/null || true)" != "$PNPM" ]; then
  npm install --global --prefix "$HOME/.local" "$PNPM"
  hash -r
fi
echo "pnpm $(pnpm -v)"

pnpm install --frozen-lockfile
pnpm build

test -f dist/index.html || { echo "✗ La compilación no ha generado dist/index.html"; exit 1; }
echo "✓ $(find dist -type f | wc -l | tr -d ' ') archivos en dist/"
