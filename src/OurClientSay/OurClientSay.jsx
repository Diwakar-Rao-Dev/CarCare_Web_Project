import { Star } from "lucide-react"
import WonerImage from "../assets/Diwakar.jpeg"

const OurClientSay = () => {
  return (
    <>
    <section className="bg-mist-950">
        <hr className="text-orange-600"/>
            <h2 className="text-5xl font-bold text-white text-center p-10">What Our <span className="text-orange-600">Clients Say</span> </h2>
        <hr className="text-orange-600"/>   

        <div className="h-90 w-300 bg-gray-900 ml-17 rounded-2xl m-5 shadow-3xl p-10">
            <div className="flex gap-1 text-orange-600 text-xl p-5">
                <Star/>
                <Star />
                <Star />
                <Star />
                <Star />
            </div>
            <p className="text-white text-xl p-5">"Best car service center in the city! They took care of my BMW like it was their own. The pricing was transparent and reasonable. Will definitely come back!"</p>

            <div className="flex gap-2 p-5-5">
                <div><img src={WonerImage} alt="Photo" className="h-20 w-20 rounded-4xl border-4"/></div>
                <div className="text-white">
                    <h3 className="text-3xl font-bold">Diwakar Rajput</h3>
                    <p>Software Engineer</p>
                    <p className="text-orange-500">BMW 3 Series</p>
                </div>
            </div>

        </div>

        <h2 className="text-white text-4xl font-bold text-center [word-spacing:15px]">LATEST <span className="text-orange-600">ARTICLES</span> </h2>
        <hr className="text-orange-500 m-5"/>

        <div>
            <button className="h-10 w-40 bg-orange-500 text-white rounded-xl ml-150 m-10">VIEW ARTICALS</button>
        </div>
    </section>    
    </>
  )
}

export default OurClientSay