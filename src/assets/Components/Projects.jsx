import homeproImage from "../../assets/homepro_image.png"
import artmindImage from "../../assets/artmind_image.png"
import dammyImage from "../../assets/dammy_image.png"

const Projects = () => {
  return (
    <section id='projects' className='scroll-mt-[60px]'>
      <div className='px-5 sm:px-10 lg:px-20 py-12 lg:py-16 bg-white'>
        <h1 className='font-heading font-bold text-3xl sm:text-4xl text-violet'>
          Selected Work
        </h1>
        <div className="mt-8 gap-6 lg:gap-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <div className='rounded-xl flex flex-col min-h-[480px] bg-white shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-lavender-200'>
            <img src={homeproImage} alt="HomePro Smart Living" className='w-full h-auto object-contain'/>
            <div className='flex flex-col flex-1 p-5 text-center items-center'>
              <h3 className='font-heading font-bold text-xl text-violet'>
                HomePro Smart Living
              </h3>
              <p className='text-gray-500 text-sm sm:text-base mt-4 leading-relaxed'>
                An e-commerce website for home appliances with product browsing and other shopping features.
              </p>
              <div className='flex flex-wrap justify-center gap-2 mt-5'>
                <span className='rounded-full px-4 py-1.5 bg-l2ilac text-gray-600 text-sm'>React</span>
                <span className='rounded-full px-4 py-1.5 bg-lilac text-gray-600 text-sm'>Tailwind CSS</span>
              </div>
              <a href='https://homepro-one.vercel.app/' target="_blank" rel="noopener noreferrer"className='mt-auto pt-6'>
                <button className='py-2.5 px-6 bg-violet text-white rounded-md hover:bg-plum transition duration-300'>
                  Live Demo
                </button>
              </a>
            </div>
          </div>
          <div className='rounded-xl flex flex-col min-h-[480px] bg-white shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-lavender-200'>
            <img src={artmindImage} alt="ArtMind AI Portal" className='w-full h-auto object-contain '/>
            <div className='flex flex-col flex-1 p-5 text-center items-center'>
              <h3 className='font-heading font-bold text-xl text-violet'>
                ArtMind AI Portal
              </h3>
              <p className='text-gray-500 text-sm sm:text-base mt-4 leading-relaxed'>
                A collaborative project featuring an AI-powered art platform with an art gallery, personalised recommendations, chatbot, and smart search.
              </p>
              <div className='flex flex-wrap justify-center gap-2 mt-5'>
                <span className='rounded-full px-4 py-1.5 bg-lilac text-gray-600 text-sm'>React</span>
                <span className='rounded-full px-4 py-1.5 bg-lilac text-gray-600 text-sm'>CSS</span>
              </div>
              <a href='https://artmind-ai-eproject.vercel.app/' target="_blank" rel="noopener noreferrer" className='mt-auto pt-6'>
                <button className='py-2.5 px-6 bg-violet text-white rounded-md hover:bg-plum transition duration-300'>
                  Live Demo
                </button>
              </a>
            </div>
          </div>
          <div className='rounded-xl flex flex-col min-h-[480px] bg-white shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-lavender-200'>
            <img src={dammyImage} alt="Dammy's Cuisine" className='w-full h-auto object-contain'/>
            <div className='flex flex-col flex-1 p-5 text-center items-center'>
              <h3 className='font-heading font-bold text-xl text-violet'>
                Dammy's Cuisine
              </h3>
              <p className='text-gray-500 text-sm sm:text-base mt-4 leading-relaxed'>
                A responsive single-page restaurant website showcasing Dammy's Cuisine, its dining experience, seasonal highlights, and reservation details.
              </p>
              <div className='flex flex-wrap justify-center gap-2 mt-5'>
                <span className='rounded-full px-4 py-1.5 bg-lilac text-gray-600 text-sm'>HTML</span>
                <span className='rounded-full px-4 py-1.5 bg-lilac text-gray-600 text-sm'>CSS</span>
              </div>
              <a href='https://single-page-website-five-ashy.vercel.app/'  target="_blank" rel="noopener noreferrer" className='mt-auto pt-6'>
                <button className='py-2.5 px-6 bg-violet text-white rounded-md hover:bg-plum transition duration-300'>
                  Live Demo
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    
  )
}

export default Projects