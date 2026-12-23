import AboutImage from "../assets/AboutImage.jpeg"
const AboutUs = () => {
    return (
        <>
            <div className="bg-mist-950">
                <div className="flex min-h-20 items-center justify-center bg-black px-4 py-4">
                <h2 className="text-center font-bold text-3xl text-white md:text-4xl">ABOUT <span className="text-orange-500">OUR GARAGE</span> </h2>
                </div>
                <div className="flex flex-col items-center gap-6 px-5 pt-5 text-white md:flex-row md:justify-evenly md:gap-0">
                    <div className="w-full md:w-150 md:pt-25">
                        <p className="leading-8">At Star Motors , we bring you a complete range of automotive care — all under one roof. From regular maintenance and repair services to car/bike foam wash, interior cleaning, denting & painting, car modification, wheel alignment, wheel balancing, and even tyre replacement with advanced tyre changer, we do it all with precision and perfection.
                            With a team of skilled technicians and modern equipment, we ensure your vehicle receives the best care, durability, and performance it deserves. Whether it’s restoring your car’s shine or enhancing its performance, Star Motors is your trusted destination for premium car and bike care services.
                        </p>
                        <p className="pt-2 text-xl">Drive In. Drive Out – With Confidence.</p>
                    </div>
                    <div className="w-full rounded-4xl p-5 md:w-auto">
                        <img className="h-auto w-full rounded-4xl border-black md:h-125 md:w-145" src={AboutImage} alt="" />
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4 bg-mist-950 p-15 text-center font-Times New Roman md:grid-cols-4 md:justify-items-center">

                <div className="h-28 w-75 bg-gray-800 rounded-2xl border-1 border-gray-600 pt-4.5 hover:-translate-y-2">
                    <h2 className="text-4xl font-bold text-orange-700">10+</h2>
                    <p className="text-white">Years of Excellence</p>
                </div>
                <div className="h-28 w-75 bg-gray-800 rounded-2xl border-1 border-gray-600 pt-4.5 hover:-translate-y-2">
                    <h2 className="text-4xl font-bold text-orange-700">10,000</h2>
                    <p className="text-white">Happy Customers</p>
                </div>
                <div className="h-28 w-75 bg-gray-800 rounded-2xl border-1 border-gray-600 pt-4.5 hover:-translate-y-2">
                    <h2 className="text-orange-700 font-bold text-4xl">100%</h2>
                    <p className="text-white">Satisfaction Rate</p>
                </div>
                <div className="h-28 w-75 bg-gray-800 rounded-2xl border-1 border-gray-600 pt-4.5 hover:-translate-y-2">
                    <h2 className="text-orange-700 font-bold text-4xl">10+</h2>
                    <p className="text-white">Services Offered</p>
                </div>
                
            </div>
        </>
    )
}

export default AboutUs