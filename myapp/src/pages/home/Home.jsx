import React from 'react';
import media from '../../assets/media.png';
import query from '../../assets/query.png';
import pick from '../../assets/pick.png';
import Why from '../../assets/Why.png';
import BlogSection from "../../components/BlogSection.jsx"

const Home = () => {
  return (
    <>

      {/* hero section started here */}
      <section className='hero-section section-padding'>
        <div className='hero-content'>
          <h1>BECOME JOB-READY WITH WEB AND DESIGN SKILLS THAT SHAPE THE DIGITAL FUTURE..</h1>
          <p className='para'>Get hands-on training in web and graphic design, preparing you for creative roles in the industry.</p>
          <div className='hero-s-btns'>
            <button>Book Demo Class</button>
           <a href='http://localhost:3000/contact'><button>Contact Us</button></a>
          </div>
        </div>
      </section>
      {/* multimedia section here */}
      <section className='multimedia-section section-padding'>
        <div className='container'>
          <div className='image-container'>
            <img src={media} alt="" />
          </div>

          <div className='multimedia-content'>
            <h2>
              <span>Himachal Pradesh </span>- Where Multimedia Is Latest Trend</h2>
            <p>Himachal Pradesh is embracing the use of multimedia in commerce, tourism, education, and cultural preservation. Examples of this include virtual tours, interactive information, and films. This movement is displaying and conserving the state's rich culture and customs while making learning more enjoyable, travel more immersive, and local businesses more approachable. Multimedia is transforming the educational landscape by offering students dynamic and captivating materials. Multimedia is also helping the tourism industry; movies, augmented reality experiences, and virtual tours make it easier for visitors to see the state's natural beauty and rich cultural legacy.</p>


          </div>
        </div>
      </section>


      {/* query section here */}

      <section className='query-section section-padding'>
        <div className='query-container'>
          <div className='query-content'>
            <h2> Have Any Query?</h2>
            <p>Have you got any inquiries concerning our courses? We are available to assist you! Please get in touch if you have any general questions,
              need help enrolling or would like more information about a particular course. We value your educational experience, therefore please don't hesitate
              to request our assitance if needed</p>
            <div className='query-s-btn'>
              <button>Contact Us</button>
            </div>
          </div>
          <div className='query-image'>
            <img src={query} alt="" />
          </div>
        </div>

      </section>


      {/* courses section started here */}

      <section className='courses-section section-padding'>
        <div className='courses-container'>
          <h2><span>Popular Courses</span> We Offer</h2>
          <p>Take a look at our well-liked courses, which are carefully crafted to improve your abilities. Come explore a world of
            knowledge with us and set out on a path towards both professional and personal development.
          </p>

        </div>
      </section>


      {/* card section started here */}
      <section className='card-section section-padding'>
        <div className='cards'>
          <h3>2D and 3D Animation</h3>
          <p>Enter the enchanting world of animation. Whether you're interested in 2D or 3D animation, our course provides a comprehensive
            understanding of animation techniques, storytelling, and industry-standard software</p>

        </div>

        <div className='cards'>
          <h3>Auto CAD</h3>
          <p>AutoCAD is a computer-aided design software used by professionals in fields such as
            architecture, interior design, civil engineering, mechanics, and electronics.</p>

        </div>

        <div className='cards'>
          <h3>Digital Content Creater</h3>
          <p>Learn the art of storytelling through video. Master industry-standard editing tools and
            techniques to transform raw footage into polished, professional videos.</p>

        </div>
      </section>


      {/* our courses started here */}
      <section className='our-courses section-padding'>
        <h2><span>Who Can Join</span> Our Courses?</h2>
        <p>Our courses are made suitable for all skill levels, from beginners to experts,
          offering a welcoming and inclusive learning environment for all</p>
        <div className='phases'>
          <div className='phase'>Students</div>
          <div className='phase'>Working Professionals</div>
          <div className='phase'>Job Seekers</div>
          <div className='phase'>Content Creator</div>


        </div>
      </section>

      {/* picks section started here */}
      <section className='picks-section section-padding'>
        <div className='picks'>
          <div className='picks-image'>
            <img src={pick} alt="" />
          </div>
          <div className='picks-content'>
            <h2>Not sure what course to pick ?</h2>
            <p>Having trouble deciding on a course? Let us lead the way! Depending on your interests and professional objectives,
              our staff may assist you in selecting the best course. Don't let doubt stop you get in touch with us for personalised
              advice on choosing the best path for you.</p>


            <button>Contact Us</button>
          </div>
        </div>
      </section>

      {/* why choose section started here */}

      <section className='why-choose section-padding'>
        <div className='why-choose-content'>
          <h2>Why Choose<span>  <br />Netcoder Technology ?</span></h2>

          <p className='paragraph'>Learn what makes Netcoder Technology different. Our courses are intended to uplift, instruct, and empower
            students, guaranteeing a fulfilling and meaningful educational experience.</p>
          <ul className='list-itmes'>
            <li><strong>Expert Guidance</strong><br/> Our experienced mentors are dedicated to guiding you through every step of your learning
              journey, providing valuable insights and expertise.</li>
            <li><strong>Hands-On Experience</strong><br/> Immerse yourself in practical learning experiences that bridge the gap between theory and real-world application, preparing you for success.</li>

            <li><strong>Comprehensive Curriculum</strong><br/> Our carefully crafted curriculum covers a wide range of topics, ensuring a thorough understanding of the subject matter.
            </li>
            <li><strong>Flexible Learning</strong><br/> Tailor your learning experience to suit your schedule and learning style with flexible options that fit your needs.</li>

            <li><strong>Career Opportunities</strong><br/> Explore a multitude of career paths and opportunities supported by our network and resources to help you achieve your professional goals.</li>

          </ul>
        </div>
        <div className='why-choose-img'>
          <img src={Why} alt="" />

        </div>

      </section>

      <BlogSection />
    </>

  )
}

export default Home;
