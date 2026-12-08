import { useState } from "react";
import Hero from "../components/landing/Hero";
import Stats from "../components/landing/Stats";
import ExploreCourses from "../components/landing/ExploreCourses";

export default function Home() {
  const [search, setSearch] = useState("");

  function handleSearch(value) {
    setSearch(value);
    document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <Hero onSearch={handleSearch} />
      <Stats />
      <ExploreCourses search={search} onClearSearch={() => setSearch("")} />
    </>
  );
}
