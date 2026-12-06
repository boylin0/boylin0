#!/usr/bin/env python3
"""Writes banner.svg from banner.template.svg, filling in the falling rain columns."""
import random
from pathlib import Path

HERE = Path(__file__).parent
GLYPHS = "01アイウエカキ0x7F"
# The rain stays clear of the terminal window and the name block.
COLUMNS = [*range(12, 700, 34), *range(1000, 1200, 34)]

rng = random.Random(7)  # Fixed seed so reruns produce the same file.


def column(x: int) -> str:
    glyphs = "".join(f'<tspan x="{x}" dy="18">{rng.choice(GLYPHS)}</tspan>' for _ in range(6))
    timing = f"animation-duration:{rng.uniform(5, 7.5):.1f}s;animation-delay:-{rng.uniform(0, 4.5):.1f}s"
    return f'    <text class="rain" x="{x}" y="0" style="{timing}">{glyphs}</text>'


rain = "  <g>\n" + "\n".join(map(column, COLUMNS)) + "\n  </g>\n"
template = (HERE / "banner.template.svg").read_text(encoding="utf-8")
(HERE.parent / "banner.svg").write_text(template.replace("  <!-- rain -->\n", rain), encoding="utf-8")
