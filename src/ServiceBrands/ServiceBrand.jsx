import Suzuki from "../assets/suzuki.png"
import Audi from "../assets/audi.png"
import Img23 from "../assets/imgi_23_Ford.png"
import Img26 from "../assets/imgi_26_mazda.png"
import Img27 from "../assets/imgi_27_chevrolet.png"
import Mercedes from "../assets/mercedes (1).png"
import Tesla from "../assets/tesla.png"
import Lamborgini from "../assets/lamborghini.png"
const ServiceBrand = () => {
  return (
    <>
    <section className="bg-black p-10">
        <div className="p-10">
           <h2 className="text-4xl font-bold text-white text-center p-2 [word-spacing:20px]">WE SERVICE <span className="text-orange-600">ALL BRANDS</span> </h2>
           <p className="text-white uppercase text-center tracking-wider">No matter the brand— from luxury to everyday models — we provide complete servicing for all <br />vehicles with precision, quality, and trusted workmanship.</p> 
           
           
           <div className="flex gap-2 animate-bounce mt-20">
                <img className="h-20 w-40 p-1 rounded-xl shadow-2xl bg-gray-600 border-2 hover:border-orange-600" src={Suzuki} alt="" />
                <img className="h-20 w-40 p-1 rounded-xl shadow-2xl bg-gray-600 border-2 hover:border-orange-600" src={Audi} alt="" />
                <img className="h-20 w-37 p-1 rounded-xl shadow-2xl bg-gray-600 border-2 hover:border-orange-600" src={Img23} alt="" />
                <img className="h-20 w-40 p-1 rounded-xl shadow-2xl bg-gray-600 border-2 hover:border-orange-600" src={Img26} alt="" />
                <img className="h-20 w-40 p-1 rounded-xl shadow-2xl bg-gray-600 border-2 hover:border-orange-600" src={Img27} alt="" />
                <img className="h-20 w-40 p-1 rounded-xl shadow-2xl bg-gray-600 border-2 hover:border-orange-600" src={Mercedes} alt="" />
                <img className="h-20 w-40 p-1 rounded-xl shadow-2xl bg-gray-600 border-2 hover:border-orange-600" src={Tesla} alt="" />
                <img className="h-20 w-40 p-1 rounded-xl shadow-2xl bg-gray-600 border-2 hover:border-orange-600" src={Lamborgini} alt="" />
           </div>
           <h2 className="text-4xl font-bold text-white text-center mt-10">Our <span className="text-orange-600">Works</span> </h2>
        </div>

    </section>
    </>
  )
}

export default ServiceBrand