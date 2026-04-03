import React, { useState, type SubmitEventHandler } from 'react'

type FormProps = {
  coordinates: {
    lat: string;
    long: string;
  };
  handleChange: (values: { lat: string; long: string }) => void;
}

const CoordinatesForm: React.FC<FormProps> = ({ coordinates, handleChange }) => {
  const [lat, setLat] = useState(coordinates.lat)
  const [long, setLong] = useState(coordinates.long)

  const handleSubmit: SubmitEventHandler = (e) => {
    e.preventDefault()
    handleChange({ lat, long })
  }

  return (
    <form style={{ marginTop: '20px' }} onSubmit={handleSubmit}>
      <label htmlFor="latitude">Latitude:</label>{' '}
      <input type="text" id="latitude" name="latitude" 
        value={lat}
        onChange={(e) => setLat(e.target.value)} />
      <br />
      <label htmlFor="longitude">Longitude:</label>{' '}
      <input type="text" id="longitude" name="longitude" 
        value={long}
        onChange={(e) => setLong(e.target.value)} />
      <br />
      <button type="submit">Get Weather</button>
    </form>
  )
}

export default CoordinatesForm
