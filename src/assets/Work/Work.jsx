import { useState } from "react";
import Hero from "./Hero.jsx";
import WorkGrid from "./WorkGrid.jsx";

const Work = () => {

  const [work, setWork] = useState("all");

  return (
    <>
        <Hero/>
        <WorkGrid work={work} setWork={setWork}/>
    </>
  )
}

export default Work
