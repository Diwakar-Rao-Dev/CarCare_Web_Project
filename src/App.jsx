import AboutUs from "./AboutUs/AboutUs"
import Footer from "./Footer/Footer"
import HeroSection from "./HeroSection/HeroSection"
import Navbar from "./Navbar/Navbar"
import OurClientSay from "./OurClientSay/OurClientSay"
import OurService from "./OurServices/OurService"
import ServiceBrand from "./ServiceBrands/ServiceBrand"
import WhyChooseUs from "./WhyChooseUs/WhyChooseUs"

const App = () => {
  return (
    <>
      <Navbar/> 
      <HeroSection/>
      <AboutUs/>
      <OurService/> 
      <WhyChooseUs/>  
      <ServiceBrand/>
      <OurClientSay/>
      <Footer/>
    </>
  )
}

export default App