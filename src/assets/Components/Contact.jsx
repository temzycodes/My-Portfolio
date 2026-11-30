const Contact = () => {
  return (
    <section id='contact' className='px-5 sm:px-10 lg:px-20 py-10 lg:py-12 bg-white'>
      <div className='px-5 sm:px-8 lg:px-16 py-8 lg:py-12 w-full min-h-[300px] rounded-xl bg-lavender-200'>
        <h2 className='text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-violet max-w-[1000px]'>Whether you have a project in mind, an opportunity to share or simply want to talk about technology, let's start a conversation.</h2>
        <p className='text-gray-500 mt-4 mb-8 text-sm sm:text-base max-w-[750px]'>
          I'm always open to new connections, interesting opportunities and conversations around technology.
        </p>
        <div className='flex flex-wrap items-center gap-4'>
          <a href='mailto:temiloluwa1411@gmail.com'>
            <button className='bg-violet px-5 py-2.5 text-white rounded-md hover:bg-plum transition'>
              Email me
            </button>
          </a>
          <a href='https://www.linkedin.com/in/treasure-amao-021b73418' target="_blank" className='text-base sm:text-lg font-heading text-plum font-bold hover:text-violet transition'>Linkedin</a>
          <a href='https://github.com/temzycodes' target="_blank" rel="noopener noreferrer" className='text-base sm:text-lg font-heading text-plum font-bold hover:text-violet transition'>Github</a>
        </div>
      </div>
    </section>
  )
}

export default Contact