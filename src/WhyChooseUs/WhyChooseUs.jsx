import BontImage from "../assets/BontImage.jpg"
import { BadgeIndianRupee, CarFront, CircleCheck, ShieldHalf, WrenchOff, Zap } from "lucide-react"

const WhyChooseUs = () => {
  return (
    <>
      <section className="bg-black p-5">

        <div className="p-5">
          <h2 className="text-4xl font-bold text-white text-center p-5 [word-spacing:20px]">⭐ Why Choose <span className="text-orange-500">US</span> </h2>
          <div className="flex justify-between p-5 mt-10">

            <div className="p-3">

              <div className="flex gap-1.5 text-white p-2">
                <div><CircleCheck className="mt-2 bg-orange-200 text-orange-700 h-10 w-8 p-1 rounded-xl" /></div>
                <div>
                  <h3 className="text-xl font-bold">Certified Expert</h3>
                  <p className="w-123">Mechanics trained and experienced technicians ensuring reliable and professional service.</p>
                </div>
              </div>

              <div className="flex gap-1.5 text-white p-2">
                <div><Zap className="mt-2 bg-orange-200 text-orange-700 h-10 w-8 p-1 rounded-xl"/></div>
                <div>
                  <h3 className="text-xl font-bold">Fast & Efficient</h3>
                  <p className="w-123">Service Quick turnaround time with high-quality workmanship—no unnecessary delays..</p>
                </div>
              </div>

              <div className="flex gap-1.5 text-white p-2">
                <div><BadgeIndianRupee className="mt-2 bg-orange-200 text-orange-700 h-10 w-8 p-1 rounded-xl"/></div>
                <div>
                  <h3 className="text-xl font-bold">Affordable & Transparent</h3>
                  <p className="w-123">Pricing Premium service at honest prices with complete clarity and no hidden charges.</p>
                </div>
              </div>

              <div className="flex gap-1.5 text-white p-2">
                <div><WrenchOff className="mt-2 bg-orange-200 text-orange-700 h-10 w-8 p-1 rounded-xl" /></div>
                <div>
                  <h3 className="text-xl font-bold">Advanced Diagnostic</h3>
                  <p className="w-123">Results We use trusted, high-grade parts for better performance and durability.</p>
                </div>
              </div>

              <div className="flex gap-1.5 text-white p-2">
                <div><ShieldHalf className="mt-2 bg-orange-200 text-orange-700 h-10 w-8 p-1 rounded-xl" /></div>
                <div>
                  <h3 className="text-xl font-bold">Quality Parts & Long-Lasting</h3>
                  <p className="w-123">Results We use trusted, high-grade parts for better performance and durability.</p>
                </div>
              </div>

              <div className="flex gap-1.5 text-white p-2">
                <div><CarFront className="mt-2 bg-orange-200 text-orange-700 h-10 w-8 p-1 rounded-xl" /></div>
                <div>
                  <h3 className="text-xl font-bold">Complete Car Care</h3>
                  <p className="w-123">Under One Roof From repairs and servicing to washing, detailing, and modification—everything in one place.</p>
                </div>
              </div>

            </div>

            <div>
              <img src={BontImage} alt="" className="h-150 w-120 rounded-xl" />
            </div>

          </div>

        </div>

      </section>
    </>
  )
}

export default WhyChooseUs