#!/bin/sh
# usage: render.sh name  (name.html -> Desktop/LAKAART-DOCS/name.pdf)
cd "$(dirname "$0")"
"C:/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf="C:/Users/DELL/Desktop/LAKAART-DOCS/$1.pdf" "file:///C:/Users/DELL/Desktop/Inglizi.com/docs/roadmaps/$1.html" >/dev/null 2>&1
