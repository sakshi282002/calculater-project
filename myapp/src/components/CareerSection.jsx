import React from 'react'
import future from '../assets/future.png';



const CareerSection = () => {
  return (
    <>
        <section className='future-container section-padding'>
        <div className='text-content'>
          <h2>We Make <span>Students For a Creative Future</span></h2>
          <p>Encourage students to work on real-world projects from the beginning. This could include designing logos, websites, branding materials, etc. Practical experience is invaluable in learning design.</p>
          <div className='features'>
            <div className='feature'>Project-Based Learning</div>
            <div className='feature'>Soft Skills Development</div>
            <div className='feature'> Community Engagement</div>
            <div className='feature'>Internships</div>
          </div>
        </div>

        <div className='future-image'>
          <img src={future} alt="" />
        </div>
      </section>
    </>
  )
}

export default CareerSection;
