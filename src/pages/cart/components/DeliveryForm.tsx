import React, { useState } from 'react';

interface DeliveryFormData {
  name: string;
  address: string;
  phone: string;
}

const DeliveryForm: React.FC = () => {
  const [formData, setFormData] = useState<DeliveryFormData>({
    name: '',
    address: '',
    phone: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Delivery details saved: ${JSON.stringify(formData)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="delivery-form" style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h3>Delivery Information</h3>
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        required
        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
      />
      <input
        type="text"
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
        required
        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        required
        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
      />
      <button type="submit" className="btn">Save Delivery Info</button>
    </form>
  );
};

export default DeliveryForm;