#!/usr/bin/env python3
"""Dobiera filmy YouTube i zdjęcia Wikimedia Commons do planu.
Filmy: wyszukiwanie YouTube -> filtr długości/popularności -> weryfikacja oEmbed.
Zdjęcia: API Wikimedia Commons, tylko wolne licencje, zapis lokalny + atrybucja.
Wynik: js/media.js (window.MEDIA)."""
import json, re, subprocess, urllib.parse, urllib.request, os, sys, html, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {"User-Agent": "TrenerUmiejetnosci/1.0 (https://github.com/datadawid-design/trener-umiejetnosci) python-urllib"}

def load_data():
    js = r"""
    global.window = {}; require('%s/js/data.js');
    console.log(JSON.stringify(window.SKILLS.map(s=>({id:s.id, imgq:s.imgq, vq:s.phases.map(p=>p.vq)}))));
    """ % ROOT
    return json.loads(subprocess.check_output(["node", "-e", js]))

def get(url):
    req = urllib.request.Request(url, headers={**UA, "Accept-Language": "en"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf8")

def walk(o, out):
    if isinstance(o, dict):
        if "videoRenderer" in o:
            v = o["videoRenderer"]
            try:
                out.append({
                    "id": v["videoId"],
                    "title": v["title"]["runs"][0]["text"],
                    "len": v.get("lengthText", {}).get("simpleText"),
                    "ch": v.get("ownerText", {}).get("runs", [{}])[0].get("text"),
                    "views": int(re.sub(r"\D", "", v.get("viewCountText", {}).get("simpleText", "0") or "0") or 0),
                })
            except Exception:
                pass
        for x in o.values(): walk(x, out)
    elif isinstance(o, list):
        for x in o: walk(x, out)

def secs(l):
    if not l: return None
    p = [int(x) for x in l.split(":")]
    s = 0
    for x in p: s = s * 60 + x
    return s

def yt_search(q):
    s = get("https://www.youtube.com/results?hl=en&search_query=" + urllib.parse.quote(q))
    m = re.search(r"var ytInitialData = (\{.*?\});</script>", s)
    out = []
    if m: walk(json.loads(m.group(1)), out)
    return out

def oembed_ok(vid):
    try:
        j = json.loads(get("https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=" + vid))
        return j.get("title")
    except Exception:
        return None

GENERIC = set("tutorial how to tips beginner beginners explained learn your the and with for from what does that this tricks trick guide basics method".split())
def relevant(title, q):
    t = title.lower()
    keys = [w for w in re.findall(r"[a-z0-9']+", q.lower()) if len(w) > 2 and w not in GENERIC]
    hits = sum(1 for w in keys if w in t)
    return hits >= min(2, len(keys)) if len(keys) >= 3 else hits >= 1

BAD = re.compile(r"kids|song|fingerboard|tech deck|iphone|jessie|math antics|#shorts|after effects|prototyping|pamela meyer|star interview|star technique", re.I)
BLOCK = set(open(os.path.join(ROOT, "scripts", "blocklist.txt")).read().split()) if os.path.exists(os.path.join(ROOT, "scripts", "blocklist.txt")) else set()
def pick(cands, max_s, used, q=""):
    good = [c for c in cands if c["id"] not in used and c["id"] not in BLOCK and secs(c["len"]) and 45 <= secs(c["len"]) <= max_s and c["views"] >= 5000
            and relevant(c["title"], q) and not BAD.search(c["title"])]
    good.sort(key=lambda c: -c["views"] ** 0.5 / (1 + secs(c["len"]) / 600))
    return good

def commons(q, n=2):
    api = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
        "action": "query", "format": "json", "generator": "search", "gsrsearch": q + " filetype:bitmap",
        "gsrnamespace": 6, "gsrlimit": 15, "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": 900})
    j = json.loads(get(api))
    pages = sorted(j.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
    res = []
    for p in pages:
        ii = p.get("imageinfo", [{}])[0]
        md = ii.get("extmetadata", {})
        lic = md.get("LicenseShortName", {}).get("value", "")
        if not re.search(r"CC|Public domain|PD", lic, re.I): continue
        if ii.get("width", 0) < 800 or ii.get("height", 0) < 500: continue
        if not p["title"].lower().endswith((".jpg", ".jpeg", ".png")): continue
        artist = re.sub("<[^>]+>", "", html.unescape(md.get("Artist", {}).get("value", "nieznany"))).strip()[:80]
        res.append({"title": p["title"], "thumb": ii["thumburl"], "page": ii["descriptionurl"], "lic": lic, "artist": artist})
        if len(res) >= n: break
    return res

def load_existing():
    p = os.path.join(ROOT, "js", "media.js")
    if not os.path.exists(p): return {"videos": {}, "images": {}}
    t = open(p, encoding="utf8").read()
    return json.loads(t[t.index("{"): t.rindex("}") + 1])

def main():
    data = load_data()
    mode = sys.argv[1] if len(sys.argv) > 1 else "--all"
    only = sys.argv[2].split(",") if len(sys.argv) > 2 else None
    media = load_existing(); media["generated"] = time.strftime("%Y-%m-%d")
    os.makedirs(os.path.join(ROOT, "img"), exist_ok=True)
    for s in data:
        if only and s["id"] not in only: continue
        used = set()
        if mode == "--images": s["vq"] = []
        max_s = 8400 if s["id"] == "ai" else 1200
        for pi, qs in enumerate(s["vq"]):
            vids = []
            for q in qs:
                try:
                    c = pick(yt_search(q), max_s, used, q)
                except Exception as e:
                    print("ERR", q, e, file=sys.stderr); c = []
                for v in c[:3]:
                    t = oembed_ok(v["id"])
                    if t:
                        v["title"] = t; vids.append(v); used.add(v["id"]); break
                time.sleep(0.4)
            media["videos"][f"{s['id']}:{pi}"] = vids
            print(s["id"], pi, [v["title"][:50] for v in vids])
        if mode == "--videos": continue
        imgs = []
        for q in s["imgq"]:
            time.sleep(4)
            try:
                for im in commons(q, 1):
                    fn = f"{s['id']}-{len(imgs)+1}.jpg"
                    req = urllib.request.Request(im["thumb"], headers=UA)
                    with urllib.request.urlopen(req, timeout=60) as r, open(os.path.join(ROOT, "img", fn), "wb") as f:
                        f.write(r.read())
                    im["file"] = "img/" + fn; imgs.append(im)
            except Exception as e:
                print("IMGERR", q, e, file=sys.stderr)
        media["images"][s["id"]] = imgs
        print(s["id"], "imgs", [i["title"] for i in imgs])
    with open(os.path.join(ROOT, "js", "media.js"), "w", encoding="utf8") as f:
        f.write("/* Wygenerowane przez scripts/fetch_media.py – filmy zweryfikowane przez YouTube oEmbed, zdjęcia z Wikimedia Commons (wolne licencje). */\n")
        f.write("window.MEDIA = " + json.dumps(media, ensure_ascii=False, indent=1) + ";\n")

if __name__ == "__main__":
    main()
