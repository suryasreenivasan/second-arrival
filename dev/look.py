"""python dev/look.py '{"size":[1366,768],"shots":[{"name":"a","at":3,"js":"..."}]}' : pictures of the real page in dev/out"""
import json, sys, time
from edge import Page
sys.stdout.reconfigure(encoding="utf-8")
def at(p, i, done=None): p.js("(()=>{const L=ARRIVAL.L,n=%d,m=%d;localStorage.setItem('second-arrival',JSON.stringify({step:n,far:n,guess:Object.fromEntries(L.slice(0,n+1).filter(l=>l.ask).map(l=>[l.id,l.right])),done:Object.fromEntries(L.slice(0,m).map(l=>[l.id,true])),seeds:{solo:21}}))})()" % (i, i if done is None else done)); p.cmd("Page.reload"); time.sleep(.4); p.wait("!!window.ARRIVAL", 10); time.sleep(.2)
if __name__ == "__main__":
    o = json.loads(sys.argv[1])
    with Page("index.html", size=o.get("size", [1366, 768]), mobile=o.get("mobile", False), limit=58) as p:
        p.wait("!!window.ARRIVAL", 20)
        for s in o["shots"]:
            if "at" in s: at(p, s["at"], s.get("done"))
            p.js(s.get("js", "1")); time.sleep(.4); p.shot(f"dev/out/{s['name']}.jpg"); print(s["name"], p.js("document.documentElement.scrollHeight+' of '+innerHeight"))
        print(p.logs)
