import React from 'react'

const Footer = () => {
  return (
    <div>
      <>
        {/* /* footer section started here */}


        <footer className='footer'>
          <h2>Keep Up With Our Latest Updates</h2>
          <p>Stay connected with our latest news and updates. Be the first to know about new courses, exclusive offers, and <br /> exciting announcements by subscribing to our newsletter.</p>

          <form>
            <input type="email" placeholder='Email Address' />
            <button type='submit'>Subscribe</button>
          </form>

          <div className='footer-links'>
            <div>
              <h3>Quick Links</h3>
              <a href="#">Home</a>
              <a href="#">About</a>
              <a href="#">Gallery</a>
              <a href="#">Contact</a>
              <a href="#">Privacy & Policy</a>
            </div>

            <div>
              <h3>Top Courses</h3>
              <a href="#">Full Stack Development</a>
              <a href="#">Graphic & Web Designing</a>
              <a href="#">MEARN Stack</a>
              <a href="#">MEAN Stack</a>
              <a href="#">Python Course</a>

            </div>

            <div>
              <h3>Features</h3>
              <a href="#">Graphic Designing</a>
              <a href="#">Animation</a>
              <a href="#">UI & UX Design</a>
              <a href="#">Digital Marketing</a>
              <a href="#">Content Creation</a>

            </div>

            <div>
              <h3>Professional Training</h3>
              <a href="#">Data Science & Machine Learning</a>
              <a href="#">Data Science & Business Analytics</a>
              <a href="#">System Design & Operating System</a>
              <a href="#">Cyber Security</a>
              <a href="#">Ethical Hacking</a>

            </div>



          </div>



          <div className='footer-copyrights'>
            <p>Copyright ©2024 All rights reserved by ♥ <a href='https://www.netcoder.in/'>Netcoder Technology</a></p>
          </div>

          <div className='color'>
            <p>Powered by Decoder Soultions</p>

          </div>

        </footer>

      </>
    </div>
  )
}

export default Footer;
