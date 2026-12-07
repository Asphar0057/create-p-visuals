import { Nav } from "@/components/Nav"; import { Clapper } from "@/components/Art";
export const metadata = { title: "Missing frame" };
export default function NotFound() {
  return <><Nav /><main id="main" className="nf paper"><Clapper text="SCENE 404" /><h1 className="disp">Missing frame</h1><p>This page ended up on the cutting-room floor, or the link has a typo.</p><a className="tag-btn" href="/#work">Back to the films</a></main></>;
}
