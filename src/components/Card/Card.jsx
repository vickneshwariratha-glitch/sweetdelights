import React from 'react'
import './Card.css'
import { useContext } from 'react'
import { CartContext } from '../../context/ContextProvider'

export const Card = ({
    imgSrc,
    imgAlt,
    title,
    description,
    price,
    buttonText,
    link,
}) => {
    const {dispatch}=useContext(CartContext)
  return (
    <div className='card-container'>
        <img src={imgSrc} alt={imgAlt} className='card-img'/>
        <h2 className='card-title text-2xl font-medium'>{title}</h2>
        <p className='card-description'>{description}</p>
        <h3 className='card-price text-xl font-medium'>&#8377;{price}</h3>
        <button className='card-btn' onClick={()=>dispatch({type:"Add",product:{title}})}>{buttonText}</button>


    </div>
  )
}
