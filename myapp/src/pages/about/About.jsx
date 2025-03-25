import React from 'react';
import about from '../../assets/about.png';
import mission from '../../assets/mission.png';
import CareerSection from '../../components/CareerSection';

const About = () => {
  return (
    <>
      <section className='About-section'>
        <div className='heading'>
          <h1>ABOUT</h1>
          <p>HOME /ABOUT</p>
        </div>

      </section>


      {/* Hub Innovation section here */}

      <section className='Hub-Innovation section-padding'>
        <div className='Innovation-content'>
          <h1> <span>Netcoder Technology</span> A Hub Of Innovation And Experts.</h1>
          <p>Founded by Nitin Kapoor in 2016, Netcoder Technology has quickly risen to become a leading hub for innovation and expertise in the IT education sector. Situated in the serene locales of Dharamshala and Hamirpur, Himachal Pradesh, we offer an extensive range of cutting-edge courses including Web Development, Data Science, Full Stack Development, Digital Marketing, Graphic Design, UI/UX Design and many more. Our mission is to foster creativity and technical mastery by providing hands-on training and real-world projects designed to give students the skills needed to thrive in the fast-changing tech landscape.</p>




          <p>Our team of expert instructors, with industry experience, ensure that students not only learn theoretical concepts but also apply them in practical scenarios. With our 100% job assistance program, we take pride in helping students and professionals secure rewarding careers in top companies. At Netcoder, we are committed to nurturing the next generation of tech innovators and problem-solvers, making us the go-to destination for anyone looking to build a successful career in IT.


          </p>
        </div>

        <div className='innovation-img'>
          <img src={about} alt="" />
        </div>
      </section>

      {/* mission  section started here */}



      <section className='mission section-padding'>

        <div className='mission-image'>
          <img src={mission} alt="" />
        </div>

        <div className='mission-content'>
          <h1>Our <span>mission</span></h1>
          <p>At Netcoder, our mission is to empower individuals with the knowledge and skills needed to thrive in the ever-evolving landscape of technology. We are dedicated to providing top-quality education and training in programming, coding, and software development, enabling our students to unlock their full potential and pursue rewarding careers in the tech industry.</p>
        </div>

      </section>



      {/* creative future section here */}
      <CareerSection />

  
  
    </>
  )
}

export default About
