import React, { useState } from 'react'

function SingleCard() {
  const [name, setName] = useState('')

  function editName() {
    window.alert('You clicked the name. Enter a new name in the next prompt.')
    const updatedName = window.prompt('Enter a name:', name)

    if (updatedName !== null && updatedName.trim() !== '') {
      setName(updatedName.trim())
    }
  }

  return (
    <section className="card" style={{ maxWidth: '250px' }}>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT30OM4cUFAmlT8379zpBEdD5OPwWSBjFZeeWhxpa38A&s=10"
        className="card-img-top"
        alt=""
      />
      <div className="card-body">
        <h4
          className="card-title"
          onClick={editName}
          style={{ cursor: 'pointer' }}
          title="Click to edit the name"
        >
          Name: {name || 'Click to enter a name'}
        </h4>
        <h5>Email: </h5>
        <h6>Phone Number: </h6>
      </div>
    </section>
  )
}

function Card() {
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <SingleCard />
      <SingleCard />
    </div>
  )
}

export default Card
