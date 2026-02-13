import React from 'react'
import icons from 'utils/exportIcons'
import "./authwith.css"

interface AuthWithProps {
    method: "google" | "facebook"
}

const methods = {
  "google": icons.google.src,
  "facebook": icons.facebook.src
}

const AuthWith = ({method}: AuthWithProps) => {

  return (
    <button className='authwith'>
      <img className='authwith__icon'  src={methods[method]} alt={method} />
    </button>
  )
}

export default AuthWith
