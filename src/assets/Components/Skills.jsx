import {
  SiReact,
  SiGithub,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiTailwindcss,
  SiFigma,
  SiVercel
} from "@icons-pack/react-simple-icons";
import {Laptop, Palette, Wrench} from "lucide-react"
const Skills = () => {
  return (
    <section id='skills' className='scroll-mt-[60px]'>
      <div className='px-5 sm:px-10 lg:px-20 py-12 lg:py-16 min-h-[250px] bg-lavender-50 block lg:flex justify-center gap-8'>
          <div className="lg:w-1/3">
            <span className='bg-plum text-lilac font-body rounded-md w-[120px] h-[40px] flex items-center justify-center'>My Skills</span>
            <h1 className='text-plum font-heading font-bold lg:text-4xl text-2xl mt-[20px]'>Tools I Work <span className='text-violet'>With</span></h1>
            <p className="text-gray-500 text-sm">A growing collection of technologies and tools I use to design, build and bring ideas to life.</p>
          </div>
          <div className="lg:w-2/3 gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[0.8fr_0.50fr_0.8fr] gap-4  mt-8">
            <div className="bg-white p-6 rounded-md flex flex-col items-center justify-center text-center gap-4 shadow-[0_6px_24px_rgba(109,63,216,0.15)] hover:-translate-y-2 transition-all duration-300">
              <h6 className="flex gap-2 font-body font-bold"><Laptop className="text-violet" />Frontend Development</h6>
              <div className='flex gap-4'>
                <div className="flex flex-col items-center gap-2">
                  <SiHtml5 color="default"/>
                  <p className="text-[12px] text-gray-500">HTML</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <SiJavascript color="default"/>
                  <p className="text-[12px] text-gray-500">JavaScript</p>
                </div> 
                <div className="flex flex-col items-center gap-2">
                   <SiReact color="default"/>
                  <p className="text-[12px] text-gray-500">React.js</p>
                </div> 
              </div>
            </div>

            <div className="bg-white p-6 rounded-md flex flex-col items-center justify-center text-center gap-4 shadow-[0_6px_24px_rgba(109,63,216,0.15)] hover:-translate-y-2 transition-all duration-300">
              <h6 className="flex gap-2 font-bold font-body"><Palette className="text-violet"/>Styling</h6>
              <div className="flex flex-col items-center">
                <SiTailwindcss color="default"/>
                <p className="text-[12px] text-gray-500">Tailwind CSS</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-md flex flex-col items-center justify-center text-center gap-4 shadow-[0_6px_24px_rgba(109,63,216,0.15)] hover:-translate-y-2 transition-all duration-300">
              <h6 className="flex gap-2 font-bold font-body"><Wrench className="text-violet"/>Tools</h6>
              <div className='flex gap-4'>
                <div className="flex gap-2 flex-col items-center">
                  <SiGit color="default"/>
                  <p className="text-[12px] text-gray-500">Git</p>
                </div>
                <div className="flex gap-2 flex-col items-center">
                  <SiGithub color="default"/>
                  <p className="text-[12px] text-gray-500">Github</p>
                </div>
                <div className="flex gap-2 flex-col items-center">
                  <SiVercel color="default"/>
                  <p className="text-[12px] text-gray-500">Vercel</p>
                </div>
                <div className="flex gap-2 flex-col items-center">
                  <SiFigma color="default"/>
                  <p className="text-[12px] text-gray-500">Figma</p>
                </div>
              </div>
            </div> 
          </div>
      </div>

    </section>
    
  )
}

export default Skills