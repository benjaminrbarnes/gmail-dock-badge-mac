#!/bin/sh
# Rebuilds the Chrome Web Store images from docs/dock-gmail-icon.png.
set -e
cd "$(dirname "$0")"
B="/System/Library/Fonts/Supplemental/Arial Bold.ttf"
R="/System/Library/Fonts/Supplemental/Arial.ttf"
BG="gradient:#1d2330-#0d1018"
icon() { # size -> icon with soft shadow on stdout as PNG
  magick dock-gmail-icon.png -resize "${1}x${1}" \( +clone -background black -shadow 60x14+0+10 \) +swap -background none -layers merge +repage png:-
}
icon 380 | magick -size 1280x800 "$BG" - -geometry +120+200 -composite \
  -fill white -font "$B" -pointsize 58 -annotate +600+330 'Unread mail,' -annotate +600+400 'right on your Dock' \
  -fill '#b8c0d0' -font "$R" -pointsize 30 -annotate +600+480 'Your Gmail unread count as a badge' \
  -annotate +600+524 'on the Gmail app, and a Dock bounce' -annotate +600+568 'when new mail arrives.' \
  -fill '#7f8aa0' -pointsize 22 -annotate +600+650 'For Gmail installed as an app from Chrome on Mac' \
  -depth 8 store-screenshot-1280x800.png
icon 150 | magick -size 440x280 "$BG" - -geometry +24+56 -composite \
  -fill white -font "$B" -pointsize 30 -annotate +214+120 'Unread mail' -annotate +214+156 'on your Dock' \
  -fill '#b8c0d0' -font "$R" -pointsize 17 -annotate +214+192 'Badge + bounce for' -annotate +214+214 'the Gmail app on Mac' \
  -depth 8 promo-small-440x280.png
icon 380 | magick -size 1400x560 "$BG" - -geometry +150+70 -composite \
  -fill white -font "$B" -pointsize 64 -annotate +640+220 'Unread mail,' -annotate +640+296 'right on your Dock' \
  -fill '#b8c0d0' -font "$R" -pointsize 30 -annotate +640+366 'Unread badge and Dock bounce' -annotate +640+408 'for the Gmail app on Mac' \
  -depth 8 promo-marquee-1400x560.png
