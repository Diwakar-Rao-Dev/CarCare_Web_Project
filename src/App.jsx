import AboutUs from "./AboutUs/AboutUs"
import Footer from "./Footer/Footer"
import HeroSection from "./HeroSection/HeroSection"
import Navbar from "./Navbar/Navbar"
import OurService from "./OurServices/OurService"
import WhyChooseUs from "./WhyChooseUs/WhyChooseUs"

const App = () => {
  return (
    <>
      <Navbar/> 
      <HeroSection/>
      <AboutUs/>
      <OurService/> 
      <WhyChooseUs/>  
      <Footer/>
    </>
  )
}

export default App