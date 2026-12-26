#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

for lang in es en; do
  nombre="CV_Cesar_Martinez_Andrade_${lang^^}"
  pdflatex -interaction=nonstopmode -halt-on-error \
    -output-directory="$tmp" -jobname="$nombre" \
    "\def\idioma{$lang}\input{cv.tex}"
  cp "$tmp/$nombre.pdf" ../
done