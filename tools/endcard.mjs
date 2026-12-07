import sharp from "sharp";import fs from "fs";
const w=JSON.parse(fs.readFileSync("src/art/paths.json")).wordmark,k=1500/w.w;
const g=(dx,dy,a,b)=>`<g transform="translate(${210+dx} ${480+dy}) scale(${k})"><path d="${w.create}${w.visuals}" fill="${a}"/><path d="${w.p}" fill="${b}" fill-rule="evenodd"/></g>`;
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><rect width="1920" height="1080" fill="#F0EBDD"/>${g(-9,7,"#2522C9","#2522C9")}${g(9,-5,"#F33A9E","#F8DD24")}${g(0,0,"#151319","#F22B3D")}</svg>`)).png().toFile("source-media/reel/end.png");
