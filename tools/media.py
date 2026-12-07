"""Transcode every portfolio film into web playback, hover preview, poster and stills.
Reads tools/media_manifest.json, writes public/media/** and docs/asset-inventory.{json,csv}."""
import json,subprocess,glob,os,sys,csv
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
FD=os.path.dirname(glob.glob(os.environ.get("LOCALAPPDATA","")+"/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin/ffmpeg.exe")[0]) if os.name=="nt" else ""
FF=os.path.join(FD,"ffmpeg"); FP=os.path.join(FD,"ffprobe")
MAX=23.5e6 # bytes; stays under the 25 MB per-file limit of common static hosts
M=json.load(open("tools/media_manifest.json",encoding="utf8"))
for d in("video","preview","poster","still"): os.makedirs("public/media/"+d,exist_ok=True)
os.makedirs("docs",exist_ok=True)
def run(*a): 
    r=subprocess.run(a,capture_output=True,text=True)
    if r.returncode: print(" ".join(a)[-400:],r.stderr[-600:],flush=True)
def job(m):
    s=m["slug"]; f="source-media/"+m["file"]
    j=json.loads(subprocess.run([FP,"-v","error","-show_streams","-show_format","-of","json",f],capture_output=True,text=True).stdout)
    v=[x for x in j["streams"] if x["codec_type"]=="video"][0]; d=float(j["format"]["duration"]); w,h=v["width"],v["height"]
    port=h>w; sq=h==w
    br=min(4.2e6,MAX*8/d-140e3)
    edge=1080 if br>1.9e6 else 720
    fr=eval(v["r_frame_rate"]); fps=["-r","30"] if fr>30.5 else []
    sc=f"scale={min(edge,w)}:-2" if port or sq else f"scale=-2:{min(edge,h)}"
    out=f"public/media/video/{s}.mp4"
    if not os.path.exists(out):
        for p in("1","2"):
            run(FF,"-v","error","-y","-i",f,"-vf",sc+":flags=lanczos,format=yuv420p",*fps,"-c:v","libx264","-preset","slow","-profile:v","high","-b:v",str(int(br)),"-maxrate",str(int(br*1.8)),"-bufsize",str(int(br*3)),"-g","60","-pass",p,"-passlogfile",f"source-media/pass-{s}",
              *(["-an","-f","null","NUL" if os.name=="nt" else "/dev/null"] if p=="1" else ["-c:a","aac","-b:a","128k","-ac","2","-map_metadata","-1","-movflags","+faststart",out]))
    pv=f"public/media/preview/{s}.mp4"
    if not os.path.exists(pv):
        a,l=m["preview"]; run(FF,"-v","error","-y","-ss",str(a),"-t",str(l),"-i",f,"-vf",("scale=420:-2" if port else "scale=480:-2" if sq else "scale=640:-2")+",fps=24,format=yuv420p","-an","-c:v","libx264","-preset","slow","-crf","28","-map_metadata","-1","-movflags","+faststart",pv)
    def still(t,o,W):
        tmp=f"source-media/tmp-{s}.png"; run(FF,"-v","error","-y","-ss",str(t),"-i",f,"-frames:v","1",tmp)
        im=Image.open(tmp).convert("RGB")
        for n,ww in W:
            k=im.copy(); k.thumbnail((ww,ww*3),Image.LANCZOS); k.save(o+n+".webp",quality=80,method=6)
        os.remove(tmp)
    still(m["poster"],f"public/media/poster/{s}",[("",1080 if port else 1600),("-sm",480 if port else 720)])
    for i,t in enumerate(m["stills"]): still(t,f"public/media/still/{s}-{i+1}",[("",640 if port else 1280)])
    o=json.loads(subprocess.run([FP,"-v","error","-select_streams","v:0","-show_entries","stream=width,height:format=size","-of","json",out],capture_output=True,text=True).stdout)
    print("done",s,flush=True)
    return dict(slug=s,originalFilename=os.path.basename(m["file"]),sourceFolder=os.path.dirname(m["file"]),driveId=m["drive"],client=m["client"],category=m["category"],durationSeconds=round(d,2),width=w,height=h,aspectRatio=round(w/h,4),fps=round(fr,2),codec=v["codec_name"],hasAudio=any(x["codec_type"]=="audio" for x in j["streams"]),fileSizeBytes=os.path.getsize(f),creationTime=j["format"].get("tags",{}).get("creation_time",""),poster=f"media/poster/{s}.webp",preview=f"media/preview/{s}.mp4",playback=f"media/video/{s}.mp4",playbackSize=f'{o["streams"][0]["width"]}x{o["streams"][0]["height"]}',playbackBytes=int(o["format"]["size"]),stills=len(m["stills"]))
if __name__!="__main__": M=[]
else:
  with ThreadPoolExecutor(3) as ex: R=list(ex.map(job,M))
  json.dump(R,open("docs/asset-inventory.json","w",encoding="utf8"),indent=1)
  with open("docs/asset-inventory.csv","w",newline="",encoding="utf8") as c:
      w=csv.DictWriter(c,R[0].keys()); w.writeheader(); w.writerows(R)
