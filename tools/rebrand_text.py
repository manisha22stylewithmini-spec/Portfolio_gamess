#!/usr/bin/env python3
"""Swap visible third-party product names in game UI copy for Manisha's own wording.
Touches display text only (model ids and API calls are left alone).
Runs over each project's source and its built copy in site/games."""
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'Game and portfolio libereey'
PAIRS = {
    ('parking-bench-table-top-puzzle', 'parking-bench'): [
        ('Race Gemini 4 Hydrogen and Decisions API across', 'A Manisha Baroliya puzzle racer: beat the AI across'),
        ('Gemini 4 Hydrogen', 'AI Racer'),
    ],
    ('pet-passport-adventure', 'pet-passport'): [
        ('Send your furry friends on a global adventure with Gemini 3.1 Flash Image',
         'Send your furry friends on a global adventure, designed by Manisha Baroliya'),
    ],
}
EXT = {'.html', '.js', '.ts', '.tsx', '.jsx'}
for (src, built), pairs in PAIRS.items():
    for base in (SRC / src, ROOT / 'site' / 'games' / built):
        for f in base.rglob('*'):
            if f.suffix not in EXT or 'node_modules' in f.parts or 'dist' in f.parts:
                continue
            t = f.read_text(encoding='utf-8', errors='surrogateescape')
            n = t
            for a, b in pairs:
                n = n.replace(a, b)
            if n != t:
                f.write_text(n, encoding='utf-8', errors='surrogateescape')
                print('updated', f.relative_to(ROOT))
