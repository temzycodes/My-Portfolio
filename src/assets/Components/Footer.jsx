import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import {ArrowUp} from "lucide-react"
import { FaXTwitter } from "react-icons/fa6";
const Footer = () => {
  return (
    <div className='px-6 sm:px-10 lg:px-20 py-8 lg:py-0 bg-violet flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4 min-h-[100px]'>
      <h1 className='text-lg lg:text-xl font-heading text-white font-bold'>Temzy<span className='text-lilac'>.codes</span></h1>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm lg:text-base">
        <a className="text-white font-body transition hover:text-lilac" href="#hero">Home</a>
        <a className="text-white font-body transition hover:text-lilac" href="#about">About</a>
        <a className="text-white font-body transition hover:text-lilac" href="#skills">Skills</a>
        <a className="text-white font-body transition hover:text-lilac" href="#projects">Projects</a>
        <a className="text-white font-body transition hover:text-lilac" href="#contact">Contact</a>
      </div>
      <div className="flex gap-5">
        <a href="https://www.linkedin.com/in/treasure-amao-021b73418" target="_blank">
          <FaLinkedin className="text-white text-2xl transition hover:text-plum"/>
        </a>
        <a href="https://github.com/temzycodes" target="_blank" rel="noopener noreferrer">
          <FaGithub className="text-white text-2xl transition hover:text-plum"/>
        </a>
        <a href="https://www.instagram.com/temzy.codes/" target="_blank" rel="noopener noreferrer">
          <FaInstagram className="text-white text-2xl transition hover:text-plum"/>
        </a>
        <a href="https://x.com/temzy_codes" target="_blank" rel="noopener noreferrer">
          <FaXTwitter className="text-white text-2xl transition hover:text-plum"/>
        </a>
      </div>
      <p className="text-lilac text-sm text-center">&copy; {new Date().getFullYear()} Temzy.codes. All rights reserved.</p>
      <a href="#hero" className="text-white flex items-center gap-2 text-sm transition hover:text-plum">Back to top <ArrowUp /></a>
    </div>
  )
}

export default Footer