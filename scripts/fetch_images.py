#!/usr/bin/env python3
"""Zdjęcia poglądowe: główna ilustracja artykułu Wikipedii -> metadane licencji z Wikimedia Commons -> zapis lokalny."""
import json, os, re, html, time, urllib.parse, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {"User-Agent": "TrenerUmiejetnosci/1.0 (https://github.com/datadawid-design/trener-umiejetnosci)"}
ART = {"zonglowanie": ["Juggling", "Juggling ball"], "negocjacje": ["Negotiation", "Handshake"], "schematy": ["Rubik's Cube", "Speedcubing"],
       "iluzja": ["Card manipulation", "Close-up magic"], "storytelling": ["Storytelling", "Public speaking"], "klamstwa": ["Polygraph", "Interview"],
       "gry": ["Chess", "Board game"], "liczenie": ["Abacus", "Mental calculation"], "rodzicielstwo": ["Parenting", "Play (activity)"],
       "pies": ["Whippet", "Dog walking"], "ai": ["Artificial neural network", "Transformer (deep learning architecture)"], "psychologia": ["Zazen", "Diaphragmatic breathing"]}
def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40) as r: return r.read()
media_p = os.path.join(ROOT, "js", "media.js"); t = open(media_p, encoding="utf8").read()
media = json.loads(t[t.index("{"): t.rindex("}") + 1])
import sys
ONLY = sys.argv[1].split(",") if len(sys.argv) > 1 else None
for sid, arts in ART.items():
    if ONLY and sid not in ONLY: continue
    imgs = []
    for a in arts:
        try:
            j = json.loads(get("https://en.wikipedia.org/w/api.php?" + urllib.parse.urlencode({"action": "query", "format": "json", "prop": "pageimages", "piprop": "name", "titles": a, "redirects": 1})))
            name = next(iter(j["query"]["pages"].values())).get("pageimage")
            if not name: print("brak", a); continue
            j2 = json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"action": "query", "format": "json", "prop": "imageinfo", "titles": "File:" + name, "iiprop": "url|extmetadata|size", "iiurlwidth": 1000})))
            p = next(iter(j2["query"]["pages"].values()))
            if "imageinfo" not in p: print("nie na commons", name); continue
            ii = p["imageinfo"][0]; md = ii.get("extmetadata", {})
            lic = md.get("LicenseShortName", {}).get("value", "")
            if not re.search(r"CC|Public domain|PD", lic, re.I) or name.lower().endswith(".svg"): print("pomijam", name, lic); continue
            artist = re.sub("<[^>]+>", "", html.unescape(md.get("Artist", {}).get("value", "nieznany"))).strip()[:80]
            fn = f"img/{sid}-{len(imgs)+1}.jpg"
            open(os.path.join(ROOT, fn), "wb").write(get(ii["thumburl"]))
            imgs.append({"title": p["title"], "file": fn, "page": ii["descriptionurl"], "lic": lic, "artist": artist, "article": a})
            print(sid, name, lic)
        except Exception as e: print("ERR", a, e)
        time.sleep(1.5)
    if imgs: media["images"][sid] = imgs
open(media_p, "w", encoding="utf8").write(t[: t.index("window.MEDIA")] + "window.MEDIA = " + json.dumps(media, ensure_ascii=False, indent=1) + ";\n")
