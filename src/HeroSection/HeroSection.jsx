import HeroImage from "../assets/HeroImage.jpeg"
const HeroSection = () => {
  return (
    <>
    <div className="flex flex-col items-center gap-6 bg-black px-5 py-8 md:flex-row md:justify-evenly md:gap-0 md:px-0 md:py-0">

        <div className="w-full text-white md:w-100 md:pt-30">
            <h2 className="w-full font-bold text-3xl leading-10 md:w-100">Premium Car Maintenance Reoair & Painting Service</h2>
            <p className="w-full leading-8 md:w-100">Keep your car running like new with expert care, precision, and reliability. From routine checkups to advanced repairs — Star Motors has you covered</p>
            <button className="text-white h-8 w-60 bg-orange-500 border-1 hover:border-orange-500 rounded-xl mt-5 hover:bg-black">BOOK YOUR SERVVICE TODAY </button>
        </div>

        <div>
            <img className="h-auto w-full max-w-150 p-5 md:h-120" src={HeroImage} alt="CarImaage" />
        </div>

    </div>
    </>
  )
}

export default HeroSection