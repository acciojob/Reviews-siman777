import React from 'react'

const Card = (props) => { 
    const { id, name, job, text, image } = props.config;
    console.log(props)
  return (
    <div>
        <p className='author'>{name}</p>
        <p className='job'>{job}</p>
        <p className='info'>{text}</p>
        <img className="person image" src={image} alt="Person" />
    </div>
  )
}

export default Card
