import React from 'react';
import typography from '../assets/typography.png';
import trends from '../assets/trends.png';
import web from '../assets/web.png';

const BlogSection = () => {
  return (
    <>
      <section className='blogs section-padding'>
        <h1>Latest <span>Blogs</span></h1>
        <p>Visit our blog to discover comprehensive information, practical advice, and the latest trends with our interesting information, stay informed and inspired.

        </p>

        <div className='main-card'>
          <div className='card'>
            <img src={typography} alt="" />
            <h3>How can typography be used effectively in branding and social media graphics?</h3>
            <p>#Graphic Designing #Web Designing #UX & UI Designing</p>
          </div>


          <div className='card'>
            <img src={trends} alt="" />
            <h3>How can typography be used effectively in branding and social media graphics?</h3>
            <p>#Graphic Designing #Web Designing #UX & UI Designing</p>
          </div>

          <div className='card'>
            <img src={web} alt="" />
            <h3>How can typography be used effectively in branding and social media graphics?</h3>
            <p>#Graphic Designing #Web Designing #UX & UI Designing</p>
          </div>

        </div>
        <div className='blog-btn'>
            <button>Read All Blogs</button>
          </div>
      </section></>
  )
}

export default BlogSection
