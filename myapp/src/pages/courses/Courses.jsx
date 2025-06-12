import React from 'react';
import { Link } from 'react-router-dom';

const Courses = () => {
  return (
    <>
      <section className='main-container'>

        <div className='content'>
          <h4>Design & Multimedia Course</h4>
          <ul>
            <Link to="/graphic">Graphic Designing</Link><br/>
            <Link to="/web">Web Designing</Link><br/>
            <Link to="/ui">UI & UX Design</Link><br/>
            <Link to="/animation">2D/3D Animation</Link><br/>
            <Link to="/motion">Motion Graphics</Link><br/>
            <Link to="/graphicweb">Graphics & Web Designing</Link><br/>
            <Link to="/digital">Digital Content Creator</Link><br/>
            <Link to="/auto">Auto CAD</Link>
          </ul>
        </div>




        <div className='content'>
          <h3>CMS & Web Technologies Courses</h3>
          <ul>
            <Link to="/webdevelop">Web Development</Link><br/>
            <Link to="/fullstack">Full Stack Development</Link><br/>
            <Link to="/mern">MERN Stack</Link><br/>
            <Link to="/mean">MEAN Stack</Link><br/>
            <Link to="/php">PHP Training</Link><br/>           
           <Link to="/wordpress">Wordpress</Link>

          </ul>
        </div>




        <div className='content'>
          <h3>Professional Training Courses</h3>
          <ul>
            <Link to="/datascience">Data Science & Business Analytics </Link><br/>
            <Link to="/datamachine">Data Science & Machine Learning</Link><br/>
            <Link to="/cyber">Complelte Cyber Security Course </Link><br/>
            <Link to="/ethical">Ethical Hacking</Link><br/>


          </ul>
        </div>


        <div className='content'>
          <h3>Digital Marketing Coursses</h3>
          <ul>
            <Link to="/dmarketing">Digital Marketing </Link><br/>
            <Link to="/social">Social Media Marketing</Link><br/>
            <Link to="/complelte">Complelte Cyber Security Course </Link><br/>
            <Link to="/seo">SEO Course</Link>


          </ul>
        </div>

        <div className='content'>
          <h3>Additional Course</h3>
          <ul>
            <Link to="/system">System Design & Operating Systems</Link><br/>
            <Link to="/algorithm">Algorithm & Data Structures in Python</Link>



          </ul>
        </div>



      </section>


      


    </>
  
)}
export default Courses;
