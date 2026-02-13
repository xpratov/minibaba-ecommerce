'use client'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import "./auth.css"
import icons from 'utils/exportIcons'
import AuthWith from 'components/AuthWith/AuthWith'
import { formatUzPhone } from 'utils/formatPhone'

const page = () => {
  const [phone, usePhone] = useState<string>("")

  const handlePhone = (value:string)=>{
    usePhone(formatUzPhone(value))
  }
  return (
  <>
  <main className='auth'>
    <header className='header'>
      <div className='header__container'>
        <Link href={"/"}>
          <Image src="/images/logotip.png" width={128} height={32} alt='Minibaba logotip'/>
        </Link>
        <div className='header__navigation'>
          <button className='header__button--language'>
            <img src={icons.global.src} alt="language" />
            O'zbekcha
          </button>
          <button className='header__button--help'>
            Yordam
          </button>
        </div>
      </div>
    </header>
    <main className='card'>
      <div className='card__logo'>
        <img src={icons.lockProfile.src} alt="lock profile" />
      </div>
      <h5 className='card__welcome'>Xush kelibsiz!</h5>
      <p className='card__status'>Kirish va xaridni davom ettirish</p>
      <span className='card__entersms'>SMS kod orqali kirish</span>
      <section className="card__forma">
        <label className='card__label'>
          Telefon raqami
          <div className='card__telefon'>
            <div className='card__prefix'>+998</div>
            <input className='card__number' value={phone} onChange={(e)=>{handlePhone(e.target.value)}} type="tel" placeholder='90 123 45 67' maxLength={12}/>
          </div>
          <p className='card__smscode'>Sizga SMS orqali tasdiqlash kodi yuboriladi.</p>
        </label>
        <button className='card__button--signin'>Kirish</button>
        <span className='card__or'>yoki</span>
        <button className='card__button--signup'>Ro'yxatdan o'tish</button>
        <span className='card__break'></span>
      </section>
      <div className='card__authwith'>
        <AuthWith method='google'/>
        <AuthWith method='facebook'/>
      </div>
      <p className='card__notice'>Davom etish orqali siz bizning <a className='card__laws' href="#">Xizmat ko'rsatish shartlari</a> va <a className='card__laws' href="#">Maxfiylik siyosatimizga</a> rozilik bildirasiz.</p>
    </main>
  </main>
  </>
  )
}

export default page
