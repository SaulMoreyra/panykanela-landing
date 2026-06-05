#!/usr/bin/env bash
# Renombra assets de WhatsApp a slugs descriptivos (ejecutar desde repo root)
set -euo pipefail
cd "$(dirname "$0")/../public/images"

mv 'WhatsApp Image 2026-06-03 at 11.15.26 PM.webp' 'galletas-mermelada-corazon-grid-rojo.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.26 PM(1).webp' 'galletas-mermelada-corazon-apiladas.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.26 PM(2).webp' 'galleta-chocolate-chip-partida.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.26 PM(3).webp' 'galleta-chocolate-chip-vitrina.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.27 PM.webp' 'pay-manzana-galletas-corazon-mesa.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.27 PM(1).webp' 'budin-naranja-leche-desayuno.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.27 PM(2).webp' 'pay-calabaza-mini-calabazas.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.27 PM(3).webp' 'croissant-capas-cafe.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.27 PM(4).webp' 'tarta-chocolate-frutos-rojos.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.27 PM(5).webp' 'pay-limon-merengue-capas.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.27 PM(6).webp' 'pay-calabaza-chocolate-vista-superior.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.27 PM(7).webp' 'cheesecake-fresas-moras-vista-superior.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.28 PM.webp' 'conos-crema-azucarados.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.28 PM(1).webp' 'cheesecake-fresas-moras-perfil.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.28 PM(2).webp' 'conchas-bandeja-mexicanas.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.28 PM(3).webp' 'pay-manzana-lattice-corte.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.28 PM(4).webp' 'pan-elote-coricos-rustico.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.29 PM.webp' 'muffins-manzana-canela-apilados.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.29 PM(1).webp' 'empanadas-dulces-azucaradas.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.29 PM(2).webp' 'muffins-chocolate-caja-regalo.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.30 PM.webp' 'galletas-jengibre-navidad-bandeja.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.30 PM(1).webp' 'casa-jengibre-decorada.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.31 PM.webp' 'pan-dulce-polvillo-caida.webp'
mv 'WhatsApp Image 2026-06-03 at 11.15.31 PM(1).webp' 'cheesecake-rebanada-chocolate.webp'
mv 'WhatsApp Image 2026-06-03 at 12.30.32 PM.webp' 'roles-canela-glaseados-macro.webp'
mv 'WhatsApp Image 2026-06-03 at 12.30.32 PM(1).webp' 'roles-canela-glaseados-primer-plano.webp'
mv 'WhatsApp Image 2026-06-03 at 12.30.32 PM(2).webp' 'pay-limon-merengue-capas-2.webp'

echo "Renamed $(ls -1 *.webp | wc -l | tr -d ' ') images."
