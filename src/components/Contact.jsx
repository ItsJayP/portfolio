import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { styles } from '../styles'
import { EarthCanvas } from './canvas'
import SectionWrapper from '../hoc/SectionWrapper'
import { slideIn } from '../utils/motion'

const Contact = () => {
  const formRef = useRef()
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })
const [loading, setLoading] = useState(false)

const handleChange = (e) => {
  const { name, value } = e.target
  setForm({...form, [name]: value})
}

const handleSubmit = (e) => {
  e.preventDefault();
  setLoading(true);

  emailjs.send(
    'service_e669en8', 
    'template_bu7cekh', 
    {
      from_name: form.name,
      to_name: 'Jay',
      from_email: form.email,
      to_email: form.email,
      message: form.message,
    },
    '2bjhLIIKIvYnlj6vW'
  )
  .then(() => {
    setLoading(false)
    alert('Thank you. I will get back to you as soon as possible.')

    setForm({
      name: '',
      email: '',
      message: '',
    })
  }, (error) => {
    setLoading(false)
    console.log(error)
    alert('Something went wrong!')
  })
}

  return (
    <div className='xl:mt-12 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden'>
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col gap-8"
        >
          <label className="flex flex-col">
            <span className='text-white font-medium mb-4'>
              Your Name
            </span>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="What's your name?"
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium transition-shadow duration-200 focus:ring-2 focus:ring-[#915eff]'
            />
          </label>

          <label className="flex flex-col">
            <span className='text-white font-medium mb-4'>
              Your Email
            </span>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="What's your email?"
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium transition-shadow duration-200 focus:ring-2 focus:ring-[#915eff]'
            />
          </label>

          <label className="flex flex-col">
            <span className='text-white font-medium mb-4'>
              Your Message
            </span>

            <textarea
              rows="7"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              placeholder="What do you want to say?"
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium resize-none transition-shadow duration-200 focus:ring-2 focus:ring-[#915eff]'
            />
          </label>
          <button
            type='submit'
            disabled={loading}
            className='bg-tertiary py-3 px-8 outline-none w-fit text-white font-bold shadow-md shadow-primary rounded-xl transition-transform duration-200 hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100'
          >
            {loading ? 'Sending...' : 'Send'}
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn('right', 'tween', 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
      >
        <EarthCanvas />
      </motion.div>
    </div>
  )
}

export default SectionWrapper(Contact, "contact")