import React from 'react'

export default function Contact() {
  return (
    <>
   <section id="Contact">
     <div className="w-[85%] mx-auto">

     <header className="flex items-center justify-center my-28">
      <h1 className="text-red-800 text-xl md:text-4xl font-bold">
        Visit Us
      </h1>
     </header>

     <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-20'>
   <div className="flex justify-start">
       <div className="max-w-[380px] w-full 
                      border border-red-500 rounded-xl 
                      p-6 shadow-xl md:shadow-xl">

        <h2 className="text-red-800 text-lg font-semibold mb-2">
          Location
        </h2>

        <p className="text-gray-600 text-sm leading-relaxed">
          123 Culinary Street Foodville, FC 12345
        </p>

       </div>
     </div>

     <div className="flex justify-start">
       <div className="max-w-[380px] w-full 
                      border border-red-500 rounded-xl 
                      p-6 shadow-xl md:shadow-xl">

        <h2 className="text-red-800 text-lg font-semibold mb-2">
         Hours
        </h2>

        <p className="text-gray-600 text-sm leading-relaxed">
          Monday - Thursday: 11am - 10pm 
          Friday - Saturday: 11am - 11pm 
          Sunday: 10am - 9pm
        </p>

       </div>
     </div>


     <div className="flex justify-start">
       <div className="max-w-[380px] w-full 
                      border border-red-500 rounded-xl 
                      p-6 shadow-xl md:shadow-xl">

        <h2 className="text-red-800 text-lg font-semibold mb-2">
          Contact
        </h2>

        <p className="text-gray-600 text-sm leading-relaxed">
          Phone: (123) 456-7890 Email:<br/> 
          info@savorybites.com
        </p>

       </div>
     </div>

     </div>



  </div>
</section>

    </>
  )
}
