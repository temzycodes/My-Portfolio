import heroImage from "../../assets/hero.png"
const Hero = () => {
  return (
    <section id="hero" className="px-10 lg:px-20 lg:min-h-[92vh] bg-[#F5F0FF] items-center block lg:flex justify-between mt-[30px]" >
      <div className="h-full lg:flex flex-col justify-center" >
        <h6 className="text-violet font-space-mono pt-[40px]  text-lg lg:mb-[30px]">Hello, I'm</h6>
        <h1 className="text-3xl md:text-5xl lg:text-7xl font-heading font-bold text-[#2E1F4D]">Treasure<strong className="text-violet">.</strong></h1>
        <p className="text-xl md:text-2xl lg:text-3xl font-space-mono pt-[30px]">Software Engineering Student & <span className="text-violet">Frontend Developer</span></p>
        <p className="text-gray-500 text-lg amt-[30px]">I build responsive, user-friendly web experiences.</p>
        <div className="flex flex-col sm:flex-row gap-2 mt-[30px]">
          <a href="#projects"><button className="w-full sm:w-[160px] h-[45px] bg-violet text-white rounded-md hover:bg-lavender-200 hover:text-violet">View my projects</button></a>
          <a href="#contact"><button className="w-full sm:w-[150px] h-[45px] bg-transparent border border-violet rounded-md hover:bg-lilac hover:border-none">Let's Connect</button></a>
        </div>
        
      </div>
      <img src={heroImage} className=" mt-[30px] lg:w-200 lg:h-120"/>
    
    </section>
  )
}

export default Hero