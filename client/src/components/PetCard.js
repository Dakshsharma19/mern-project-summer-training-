import React from 'react';

const PetCard = ({ pet }) => {
  return (
    <div style={styles.card}>
      <img src={pet.imageUrl} alt={pet.name} style={styles.img} />
      <h3>{pet.name}</h3>
      <p><strong>Breed:</strong> {pet.breed}</p>
      <p><strong>Age:</strong> {pet.age}</p>
      <p>{pet.description}</p>
    </div>
  );
};

const styles = {
  card: {
    width: '250px',
    padding: '20px',
    margin: '15px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textAlign: 'center',
    backgroundColor: '#fff'
  },
  img: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '8px'
  }
};

export default PetCard;
