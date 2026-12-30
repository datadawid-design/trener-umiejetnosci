#!/usr/bin/env python3
"""Ręczne korekty doboru filmów (pins.json) – każdy film weryfikowany przez oEmbed."""
import json, os, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(ROOT, "js", "media.js"); t = open(p, encoding="utf8").read()
media = json.loads(t[t.index("{"): t.rindex("}") + 1])
pins = json.load(open(os.path.join(ROOT, "scripts", "pins.json")))
old = {v["id"]: v for vs in media["videos"].values() for v in vs}
for key, items in pins.items():
    out = []
    for vid, ln in items:
        j = json.loads(urllib.request.urlopen("https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=" + vid, timeout=30).read())
        o = old.get(vid, {})
        out.append({"id": vid, "title": j["title"], "ch": j["author_name"], "len": ln or o.get("len"), "views": o.get("views", 0), "pinned": True})
    if key == "klamstwa:2":
        out += [v for v in media["videos"].get(key, []) if "Granhag" in v["title"] or "Par Ander" in v["title"]]
    media["videos"][key] = out
    print(key, [v["title"][:50] for v in out])
with open(p, "w", encoding="utf8") as f:
    f.write(t[: t.index("window.MEDIA")] + "window.MEDIA = " + json.dumps(media, ensure_ascii=False, indent=1) + ";\n")
