#!/bin/bash
# يشغّل خادماً محلياً حتى تعمل ميزة PWA (التثبيت كتطبيق) ثم يفتح العرض
cd "$(dirname "$0")"
PORT=8765
echo "MCDC حج — http://localhost:$PORT  (اضغط Ctrl+C للإيقاف)"
( sleep 1; open "http://localhost:$PORT" ) &
python3 -m http.server $PORT
