import React from 'react';
import img from '../../assets/img.jpg';
import netcoder from '../../assets/netcoder.jpg';
import classroom from '../../assets/classroom.jpg';
import Event from '../../assets/Event.jpg';
import Award from '../../assets/Award.jpg';
import IntNetcoder from '../../assets/IntNetcoder.jpg';
import Internship from '../../assets/Internship.png';
import Students from '../../assets/Students.jpg';
import Workshop from '../../assets/Workshop.jpg';
import last from '../../assets/last.jpg';

const Gallery = () => {
  return (
    <>

      <section className='gallery-section'>
        <div className='heading'>
          <h1>GALLERY</h1>
          <p>HOME / GALLERY</p>
        </div>
        
      </section>

      <section className='gallery-images'>
        <div>
          <img src={netcoder} alt="" />
        </div>


        <div>
          <img src={classroom} alt="" />
        </div>

        <div>
          <img src={Event} alt="" />
        </div>

        <div>
          <img src={Award} alt="" />
        </div>

        <div>
          <img src={img} alt="" />
        </div>

        <div>
          <img src={IntNetcoder} alt="" />
        </div>

        <div>
          <img src={Internship} alt="" />
        </div>

        <div>
          <img src={Students} alt="" />
        </div>

        <div>
          <img src={Workshop} alt="" />
        </div>

        <div>
          <img src={last} alt="" />
        </div>
      </section>



    </>
  )
}

export default Gallery;

