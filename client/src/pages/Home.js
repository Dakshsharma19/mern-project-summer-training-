import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PetCard from '../components/PetCard';

const Home = () => {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/pets')
      .then(res => setPets(res.data))
      .catch(err => console.error('Error fetching pets:', err));
  }, []);

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Available Pets for Adoption</h1>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        {pets.map(pet => (
          <PetCard key={pet._id} pet={pet} />
        ))}
      </div>
    </div>
  );
};

export default Home;
