"""Cuts the silent 16:9 showreel from finished films. Landscape shots run full frame; portrait shots run as triptychs."""
import json,subprocess,os,glob
from media import FF,FP
M={m["slug"]:m for m in json.load(open("tools/media_manifest.json",encoding="utf8"))}
L=lambda s,t,d:("L",[(s,t)],d)
T=lambda d,c,*a:("T",list(a),d,c)
CUTS=[L("rat-race",0.6,1.5),L("ttt",13.2,1.4),L("ttt",38.4,.9),L("ttt",43.2,1.1),
T(1.7,"F22B3D",("utsav-mixed-media",2.3),("not-your-average",8.0),("camping-heroes",4.3)),
L("spotify-pro",7.2,1.3),L("dark-truth",1.7,1.2),L("dark-truth",13.6,1.5),
L("oude-haven",10.6,1.2),L("oude-haven",19.2,1.3),
T(1.8,"F8DD24",("camping-countdown",7.0),("camping-countdown",8.6),("camping-countdown",16.6)),
L("utsav-day-4",15.9,1.2),L("utsav-day-4",21.6,1.2),L("ttt",67.6,1.4),L("ttt",92.4,1.7),
L("sietse-teaser",16.0,1.5),L("sietse-teaser",20.6,1.1),
T(1.8,"2522C9",("not-your-average",5.0),("maadi-project",2.4),("utsav-mixed-media",14.6)),
L("article-19-end-film",59.6,1.4),L("rat-race",25.2,1.0),L("rat-race",44.6,1.4),
L("wedding-invite",1.0,1.5),L("one-bms",46,1.2),
T(1.7,"F33A9E",("camping-heroes",13.3),("camping-heroes",7.6),("camping-heroes",16.2)),
L("dark-truth",26.6,1.2),L("spotify-pro",14.4,1.3),L("ttt",105,1.5),L("ttt",121.5,1.4),
T(1.8,"151319",("not-your-average",10.9),("utsav-mixed-media",8.6),("not-your-average",17)),
L("ttt",138.6,1.5),L("ttt",146.6,1.4),L("ttt",151.4,1.6)]
FPS=30; os.makedirs("source-media/reel",exist_ok=True); cues=[]; t=0; lst=[]
for i,c in enumerate(CUTS):
    n=round(c[2]*FPS); out=f"source-media/reel/{i:02}.mp4"; a=[]
    for s,st in c[1]: a+=["-ss",str(st),"-t",str(c[2]+.3),"-i","source-media/"+M[s]["file"]]
    if c[0]=="L": fc="[0:v]fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,format=yuv420p[o]"
    else:
        fc="".join(f"[{k}:v]fps=30,scale=568:1010,setsar=1,pad=584:1026:8:8:0x151319[v{k}];" for k in range(3))
        fc+=f"color=0x{c[3]}:s=1920x1080:r=30[b];[b][v0]overlay=x='42':y='27-40*max(0,1-t*6)'[p];[p][v1]overlay=x=668:y='27+60*max(0,1-t*5)'[q];[q][v2]overlay=x=1294:y='27-40*max(0,1-t*4)',format=yuv420p[o]"
    r=subprocess.run([FF,"-v","error","-y",*a,"-filter_complex",fc,"-map","[o]","-frames:v",str(n),"-an","-c:v","libx264","-crf","14","-preset","fast","-r","30",out],capture_output=True,text=True)
    if r.returncode: print(r.stderr)
    cues.append(dict(t=round(t,3),slugs=list(dict.fromkeys(s for s,_ in c[1])))); t+=n/FPS; lst.append(f"file '{i:02}.mp4'")
e="source-media/reel/end.png"; n=66
if os.path.exists(e):
    subprocess.run([FF,"-v","error","-y","-loop","1","-i",e,"-vf","fps=30,scale=1920:1080,format=yuv420p","-frames:v",str(n),"-c:v","libx264","-crf","14","-preset","fast","source-media/reel/99.mp4"]); lst.append("file '99.mp4'"); cues.append(dict(t=round(t,3),slugs=[])); t+=n/FPS
open("source-media/reel/l.txt","w").write("\n".join(lst))
subprocess.run([FF,"-v","error","-y","-f","concat","-safe","0","-i","source-media/reel/l.txt","-c:v","libx264","-preset","slow","-b:v","3600k","-maxrate","6500k","-bufsize","9000k","-profile:v","high","-g","30","-movflags","+faststart","public/media/video/showreel.mp4"])
json.dump(dict(duration=round(t,2),cues=cues),open("src/content/showreel.json","w"))
subprocess.run([FF,"-v","error","-y","-i","public/media/video/showreel.mp4","-vf",f"fps=1.5,scale=300:-2,tile=8x9","-frames:v","1","source-media/reel/sheet.jpg"]); print(t,os.path.getsize("public/media/video/showreel.mp4"))
