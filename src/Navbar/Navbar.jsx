import LoGoImage from "../assets/LoGoImage.png"
const Navbar = () => {
  return (
    <>
    <header className="flex flex-col gap-3 bg-black px-4 py-3 items-center md:flex-row md:justify-around md:gap-0 md:px-0 md:py-0 md:h-25">
        <div>
            <img className="h-25 w-35" src={LoGoImage} alt="" />
        </div>
        <nav>
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-white font-serif">
                <li className=" hover:text-orange-500"><a href="#">Home</a></li>
                <li className=" hover:text-orange-500"><a href="#">About <span className="text-orange-500">+</span></a></li>
                <li className=" hover:text-orange-500"><a href="#">Services <span className="text-orange-500">+</span></a></li>
                <li className=" hover:text-orange-500"><a href="#">Blog</a></li>
                <li className=" hover:text-orange-500"><a href="#">Our Works</a></li>
                <li className=" hover:text-orange-500"><a href="#">Contact Us</a></li>

            </ul>
        </nav>   
            <button className="text-white border-orange-500 h-8 w-35 border-1 hover:bg-orange-500 rounded">+91 9999955555</button>
    </header>    
    </>
  )
}

export default Navbar