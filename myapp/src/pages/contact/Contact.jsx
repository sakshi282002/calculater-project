import React from 'react'
import contact from '../../assets/contact.png';

const Contact = () => {
  return (
    <>

      <section className='contact-section'>
        <div className='heading'>
          <h1>CONTACT</h1>
          <p>HOME / CONTACT</p>
        </div>
      </section>

      {/* form section here */}

      <section class="container">
        <div class="contact">
            <div class="info-box">
                <h2><span>Office</span></h2>
                <p><strong>Dharamshala Branch Office</strong><br/>
                Near Govt. ITI, above Gramin Bank Dari,
                Dharamshala (176057)</p>
                <p><strong>Hamirpur Branch Office</strong><br/>
                2nd Floor, Vinay Traders, Nadaun Chowk, Hamirpur (177001)</p>
            </div>
            <div class="info-box">
                <h2><span>Phone</span></h2>
                <p>Mon to Sat 10 am to 5 pm</p>
                <p><strong>+91 9816732055, 7590832055</strong></p>
            </div>
            <div class="info-box">
                <h2><span>Chat To Us</span></h2>
                <p>Send us your query anytime!</p>
                <p><strong>mailto:info@netcoder.in</strong></p>
            </div>
        </div>
        <div class="form-section">
          <img src={contact} alt="" />
            <h2>Let Us Know What You Want to Learn</h2>
            <select>
                <option>Graphic Designing</option>
                <option>Web Development</option>
                <option>Digital Marketing</option>
                <option>Python Programming</option>
            </select><br/>
            <button>Continue</button>
        </div>
    </section>



    </>
  )
}

export default Contact
