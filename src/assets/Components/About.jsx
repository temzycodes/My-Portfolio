import {Rocket} from "lucide-react"
import {Sparkles} from "lucide-react"
import {ChartNoAxesCombined} from "lucide-react"

const About = () => {
  return (
    <section id='about' className='scroll-mt-[60px]'>
      <div className='px-5 sm:px-10 lg:px-20 py-12 lg:py-16 bg-[#E4D6FF] flex flex-col justify-center gap-y-5'>
        <div className='bg-plum text-lilac font-body rounded-md w-[170px] h-[40px] flex items-center justify-center'>GET TO KNOW ME</div>
          <h1 className='text-plum font-heading font-bold lg:text-4xl text-2xl'>The person behind the <span className='text-violet'>code</span></h1>
          <p className='text-gray-500 lg:max-w-[600px] text-center'>I'm Treasure, a curious mind passionate about technology, creativity and building meaningful digital experiences. I'm constantly learning, experimenting and exploring new ways to turn challenges into practical solutions.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            <div className="bg-white p-6 rounded-md flex flex-col items-center justify-center text-center gap-4 shadow-[0_6px_24px_rgba(109,63,216,0.15)] hover:-translate-y-2 transition-all duration-300
            border border-purple-100">
              <div className="w-[50px] h-[50px] flex items-center justify-center bg-lavender-200 rounded-[50%]"><Rocket className='text-violet' /></div>
              <div>
                <h6 className='font-body text-violet font-bold'>My journey</h6>
                <p className="text-md text-gray-500 font-body">A growing journey of curiosity, learning and building digital experiences.</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-md flex flex-col items-center justify-center text-center gap-4 shadow-[0_6px_24px_rgba(109,63,216,0.15)] hover:-translate-y-2 transition-all duration-300
            border border-purple-100">
              <div className="w-[50px] h-[50px] flex items-center justify-center bg-lavender-200 rounded-[50%]"><Sparkles className='text-violet' /></div>
              <div>
                <h6 className='font-body text-violet font-bold'>What I enjoy</h6>
                <p className="text-md text-gray-500 font-body">Creating, exploring new ideas and learning new things.</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-md flex flex-col items-center justify-center text-center gap-4 shadow-[0_6px_24px_rgba(109,63,216,0.15)] hover:-translate-y-2 transition-all duration-300
            border border-purple-100">
              <div className="w-[50px] h-[50px] flex items-center justify-center bg-lavender-200 rounded-[50%]"><ChartNoAxesCombined className='text-violet' /></div>
              <div>
                <h6 className='font-body text-violet font-bold '>My Goal</h6>
                <p className="text-md text-gray-500 font-body">To learn, innovate and build technology that solves real problems.</p>
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}

export default About