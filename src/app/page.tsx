import { Nav } from "@/components/Nav"; import { Intro } from "@/components/Intro"; import { Viewer } from "@/components/Viewer"; import { Motion } from "@/components/Motion";
import { Hero } from "@/components/chapters/Hero"; import { About } from "@/components/chapters/About"; import { Showreel } from "@/components/chapters/Showreel"; import { Archive } from "@/components/chapters/Archive";
import { Storyrise } from "@/components/chapters/Storyrise"; import { Flamingles } from "@/components/chapters/Flamingles"; import { UrbanBasic } from "@/components/chapters/UrbanBasic"; import { Leadership } from "@/components/chapters/Leadership";
import { Lab } from "@/components/chapters/Lab"; import { Toolkit } from "@/components/chapters/Toolkit"; import { Journey } from "@/components/chapters/Journey"; import { Contact, Footer } from "@/components/chapters/Contact";

export default function Home() {
  return (
    <>
      <Intro /><Nav home />
      <main id="main"><Hero /><About /><Showreel /><Archive /><Storyrise /><Flamingles /><UrbanBasic /><Leadership /><Lab /><Toolkit /><Journey /><Contact /></main>
      <Footer /><Viewer /><Motion />
    </>
  );
}
