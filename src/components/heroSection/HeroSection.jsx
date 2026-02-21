import React from 'react'
import style from './heroSection.module.css'
import heroImage from '../../assets/hero_image.png'
import encryptionLockImage from '../../assets/encryption_lock_image.png'
import useIsMobile from '../../hooks/useIsMobile'
const HeroSection = () => {
  const isMobile = useIsMobile();
  return (
    <div className={style.hero_section} style={{ display:`${(isMobile)?"none":"flex"}`}}>
        <div className={style.hero_page_content_wrapper}>
            <img className={style.hero_image} src={heroImage} alt="hero image" />
            <h1 className={style.logo_wordmark}>Pocket Notes</h1>
            <p className={style.sub_heading1}>Send and receive messages without keeping your phone online.</p>
            <p className={style.sub_heading2}>Use Pocket Notes on up to 4 linked devices and 1 mobile phone</p>
        </div>
        <div className={style.encryption_wrapper}>
            <img src={encryptionLockImage} alt="encryption logo" />
            <p className={style.encryption_text}>end-to-end encrypted</p>
        </div>
    </div>
  )
}

export default HeroSection
