import React from "react";
import Hero from "../components/Hero";
import SkillsAndServices from "../components/SkillsAndServices";
import ServicesSection from "../components/ServicesSection";
import MyWork from "../components/MyWork";
import Price from "../components/Price";
import ExperienceAndSkills from "../components/ExperienceAndSkills";
import Review from "../components/Review";


function Home() {
  return (
    <div>
      <Hero />
      <SkillsAndServices />
      <ServicesSection />
      <MyWork></MyWork>
      <Price></Price>
      <ExperienceAndSkills></ExperienceAndSkills>
      <Review></Review>
     
    </div>
  );
}

export default Home;
