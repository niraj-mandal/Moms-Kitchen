import { Hero } from "@/components/hero";
import { Delivery, Favourites, MenuPicks, Promises, StoryBand, Visit } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <Promises />
      <Favourites />
      <StoryBand />
      <MenuPicks />
      <Delivery />
      <Visit />
    </>
  );
}
