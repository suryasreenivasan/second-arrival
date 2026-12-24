"""python dev/test_quake.py : checks the waves, the paper lines and the map"""
import sys
from edge import Page
sys.stdout.reconfigure(encoding="utf-8")
with Page("dev/checks.html", limit=40) as p:
    p.wait("window.results", 20); r = p.js("results")
    for n, good, w in r: print("ok  " if good else "FAIL", n + (": " + w if w else ""))
    print(p.logs)
sys.exit(any(not x[1] for x in r) or bool(p.logs))
