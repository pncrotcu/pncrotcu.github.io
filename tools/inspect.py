# Prints only tab names and row counts (no names, no student numbers) for debugging. Output goes to the public inspect-status branch.
import json, os, urllib.request
u = "https://%s.supabase.co/functions/v1/api?forceFunctionRegion=ap-southeast-1" % os.environ["PROJECT_ID"]
def post(b):
    r = urllib.request.Request(u, data=json.dumps(b).encode(), headers={"Content-Type": "text/plain"})
    return json.load(urllib.request.urlopen(r, timeout=120))
k = os.environ["SUPABASE_DB_PASSWORD"]
if "setup" in open(os.path.join(os.path.dirname(__file__), "inspect.txt")).read(): print("setup:", post({"admin": "setup", "key": k}))
l = post({"admin": "list", "key": k})
for t in l.get("v", []): print("%-32s %d" % (t["name"], t["rows"]))
