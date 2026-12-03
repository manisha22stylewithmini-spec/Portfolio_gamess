#!/usr/bin/env python3
"""Inject the shared Manisha Baroliya brand layer into every built game.
Run after rebuilding a project:  python3 tools/brand_games.py"""
import pathlib, re

GAMES = {  # slug: (display name, badge corner)
    'alpine-peak': ('Alpine Peak', 'tc'),
    'argon-tennis': ('Argon Tennis', 'tl'),
    'clockwork-sanctum': ('Clockwork Sanctum', 'bl'),
    'koerner-hall': ('Koerner Hall', 'tr'),
    'omni-product-studio': ('Omni Product Studio', 'br'),
    'parking-bench': ('Parking Bench', 'bl'),
    'pelican-campus-quest': ('Pelican Campus Quest', 'bl'),
    'pet-passport': ('Pet Passport Adventure', 'tl'),
    'pocket-world': ('Pocket World Terrarium', 'bl'),
}
root = pathlib.Path(__file__).resolve().parent.parent / 'site' / 'games'
for slug, (name, pos) in GAMES.items():
    f = root / slug / 'index.html'
    html = f.read_text(encoding='utf-8')
    html = re.sub(r'\s*<script src="\.\./\.\./brand/brand\.js"[^>]*></script>', '', html)
    html = re.sub(r'<title>.*?</title>', f'<title>{name} — Manisha Baroliya</title>', html, flags=re.S)
    html = re.sub(r'<meta name="author"[^>]*>\s*', '', html)
    tag = (f'<meta name="author" content="Manisha Baroliya">\n'
           f'    <script src="../../brand/brand.js" data-game="{name}" data-pos="{pos}" defer></script>\n  </head>')
    html = html.replace('</head>', tag, 1)
    f.write_text(html, encoding='utf-8')
    print('branded', slug)
