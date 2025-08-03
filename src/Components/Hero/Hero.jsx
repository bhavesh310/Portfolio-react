import React from 'react'
import './Hero.css'
import bhavesh_profile from '../../assets/bhavesh_profile.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={bhavesh_profile} alt="" className='profile-img' />
      <h1><span>I'm Bhavesh Ghatode,</span> FullStack developer based in India.</h1>
      <p>I am a FullStack developer from Nagpur, India with 1+ years of experience in IBM, Edunet Foundation etc.</p>
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
        <div className="hero-resume">My resume</div>
      </div>
    </div>
  )
}

export default Hero
