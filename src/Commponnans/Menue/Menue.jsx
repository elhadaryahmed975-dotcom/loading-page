import React from 'react'
import Imgeas1 from "../../assets/imges/new-years-eve-518032_1280.JPG"
import imges2 from "../../assets/imges/cheese-burger-7323674_1280.JPG"
import imgeas3 from "../../assets/imges/gourmet-2446699_1280.JPG"
import images4 from "../../assets/imges/spaghetti-7113_1280.JPG"
import images5 from "../../assets/imges/salad-3419088_1280.JPG"
import imgeas6 from "../../assets/imges/cake-5128889_1280.JPG"

export default function Menue() {
  return (
    <>
    <section id="menue">
  <div className="w-[85%] mx-auto">

    <header className="flex items-center justify-center mt-10">
      <h1 className="text-xl md:text-3xl md:font-bold text-red-700">
        Our Menu
      </h1>
    </header>

    {/* Cards Container */}
    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 ">

      {/* Card */}
      <div className="border border-red-700 rounded-xl shadow-xl overflow-hidden group">
        <div className="w-full h-72 overflow-hidden">
          <img
            src={Imgeas1}
            className="w-full h-full object-cover 
             transition-transform duration-300
             group-hover:-translate-y-3"
            alt="Grilled Salmon"
          />
        </div>

        <div className="p-4">
          <p className="text-red-700 font-semibold">Grilled Salmon</p>
          <p className="text-orange-700 mt-2">$24.99</p>
          <p className="mt-3 text-sm text-gray-600">
            Fresh Atlantic salmon with lemon butter sauce,
            served with roasted potatoes and seasonal vegetables.
          </p>
        </div>
      </div>

      {/* Card */}
      <div className="border border-red-700 rounded-xl shadow-xl overflow-hidden group">
        <div className="w-full h-72">
          <img
            src={imges2}
            className="w-full h-full object-cover 
             transition-transform duration-300
             group-hover:-translate-y-3"
            alt="Classic Burger"
          />
        </div>

        <div className="p-4">
          <p className="text-red-700 font-semibold">Classic Burger</p>
          <p className="text-orange-700 mt-2">$16.99</p>
          <p className="mt-3 text-sm text-gray-600">
            100% Angus beef patty with cheddar 
            cheese, crispy bacon, lettuce, tomato, 
            and our signature sauce.
          </p>
        </div>
      </div>

       {/* Card */}
      <div className="border border-red-700 rounded-xl shadow-xl overflow-hidden group">
        <div className="w-full h-72">
          <img
            src={imgeas3}
            className="w-full h-full object-cover
             transition-transform duration-300
             group-hover:-translate-y-3"
            alt="Pepperoni Pizza"
          />
        </div>

        <div className="p-4">
          <p className="text-red-700 font-semibold">Pepperoni Pizza</p>
          <p className="text-orange-700 mt-2">$18.99</p>
          <p className="mt-3 text-sm text-gray-600">
            Hand-tossed dough topped with tomato 
            sauce, mozzarella cheese, pepperoni, 
            mushrooms, and black olives.
          </p>
        </div>
      </div>

      {/* Pasta */}
        <div className="border border-red-700 rounded-xl shadow-xl overflow-hidden group">
        <div className="w-full h-72">
          <img
            src={images4}
            className="w-full h-full object-cover
             transition-transform duration-300
             group-hover:-translate-y-3"
            alt="Pasta Carbonara"
          />
        </div>

        <div className="p-4">
          <p className="text-red-700 font-semibold">Pasta Carbonara</p>
          <p className="text-orange-700 mt-2">$19.99</p>
          <p className="mt-3 text-sm text-gray-600">
            Al dente spaghetti with creamy egg 
            sauce, pancetta, parmesan cheese, and 
            cracked black pepper.
          </p>
        </div>
      </div>

      {/* Garden Salad */}
        <div className="border border-red-700 rounded-xl shadow-xl overflow-hidden group">
        <div className="w-full h-72">
          <img
            src={images5}
            className="w-full h-full object-cover 
             transition-transform duration-300
             group-hover:-translate-y-3"
            alt="Garden Salad"
          />
        </div>

        <div className="p-4">
          <p className="text-red-700 font-semibold">Garden Salad</p>
          <p className="text-orange-700 mt-2">$12.99</p>
          <p className="mt-3 text-sm text-gray-600">
            Fresh mixed greens with cherry tomatoes,
             cucumber, red onion, croutons, and your 
             choice of dressing.
          </p>
        </div>
      </div>

      {/* Chocolate Lava Cake */}
         <div className="border border-red-700 rounded-xl shadow-xl overflow-hidden group">
        <div className="w-full h-72">
          <img
            src={imgeas6}
            className="w-full h-full object-cover 
             transition-transform duration-300
             group-hover:-translate-y-3"
            alt="Chocolate Lava Cake"
          />
        </div>

        <div className="p-4">
          <p className="text-red-700 font-semibold">Chocolate Lava Cake</p>
          <p className="text-orange-700 mt-2">$8.99</p>
          <p className="mt-3 text-sm text-gray-600">
            Warm chocolate cake with a molten 
            center, served with vanilla ice cream and 
            fresh berries.
          </p>
        </div>
      </div>







    </div>

  </div>
</section>









    </>
  )
}
