import React from 'react'
import CareerSection from '../../components/CareerSection';
import manhor from '../../assets/manhor.jpeg';
import Saurabh from '../../assets/Saurabh.jpeg';
import Shivdeep from '../../assets/Shivdeep.png';
import akshay from '../../assets/akshay.png';

const Career = () => {
  return (
    <>
      <section className='career-section'>
        <div className='heading'>
          <h1>CAREER</h1>
          <p>HOME / CAREER</p>
        </div>
      </section>
      <CareerSection />

      {/* our alumni here */}

      <section className='alumni section-padding'>
        <div className='alumni-para'>
        <h2><span>Our Alumni</span></h2>
        <p>"Empowering our alumni to shape the future, one success story at a time."</p>
        </div>


        <div className='aluminss'>

          <div className='alumnis'>
            <div className='alumni-img'>
              <img src={manhor} alt="" />
              <p>Manhor Lal</p>
              <h3>Full Stack Developer</h3>
              <p>Cubix Technologies</p>
            </div>


          </div>

          <div className='alumnis'>
            <div className='alumni-img'>
              <img src={Saurabh} alt="" />
              <p>Saurabh Guleria</p>
              <h3> UI/UX Designer</h3>
              <p> App Mechanic</p>
            </div>

          </div>

          <div className='alumnis'>
            <div className='alumni-img'>
              <img src={Shivdeep} alt="" />
              <p>Shivdeep</p>
              <h3>Sr.Port Engineer</h3>
              <p>Smith Enterprises At JNPT</p>
            </div>

          </div>

          <div className='alumnis'>
            <div className='alumni-img'>
              <img src={akshay} alt="" />
              <p>Akshay Bhardwaj</p>
              <h3>Graphic Desinger</h3>
              <p>Swiftedge Solutions PvT.Ltd.</p>
            </div>

          </div>
        </div>


      </section>
    </>
  )
}

export default Career
