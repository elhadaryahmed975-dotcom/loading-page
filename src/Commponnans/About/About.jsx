import React from 'react'
import images1 from "../../assets/imges/woman-3723444_1280.JPG"
import Menue from '../Menue/Menue'
import Contact from '../Contact/Contact'

export default function About() {
  return (
    <>
      <section id="about" className="py-16">
        <div className="w-[85%] mx-auto">

          <div className="flex flex-col md:flex-row items-center gap-10">

            {/* Text */}
            <div className="md:w-1/2">
              <p className="mb-6 text-lg md:text-xl leading-relaxed">
                Founded in 2005, Savory Bites began as a small family-owned
                restaurant with a passion for sharing our cultural heritage
                through food. What started as a modest eatery has grown into
                one of the city's most beloved dining destinations.
              </p>

              <p className="mb-6 text-lg md:text-xl leading-relaxed">
                Our chefs combine traditional recipes with modern techniques,
                creating dishes that are both familiar and exciting. We're
                committed to sustainability, sourcing our ingredients from
                local farmers and producers whenever possible.
              </p>

              <p className="text-lg md:text-xl leading-relaxed">
                At Savory Bites, we don't just serve meals – we create memorable
                dining experiences where every bite tells a story.
              </p>
            </div>

            {/* Image */}
            <div className="md:w-1/2 w-full">
              <img
                src={images1}
                alt="Cooking"
                className="w-full max-w-md mx-auto rounded-2xl shadow-lg"
              />
            </div>

          </div>

        </div>
      </section>

      {/* Menue */}
      <section>
     <Menue></Menue>
      </section>

      {/* Contact */}
      <section>
        <Contact></Contact>
      </section>
     
    </>
  )
}
