// BloodType.js
import React, { useState, useEffect } from 'react';

const BloodType = ({ onChange }) => {
  console.log('BloodType Component');
  const [bloodType, setBloodType] = useState('');

  useEffect(() => {
    // Trigger the onChange callback when bloodType changes
    onChange(bloodType);
  }, [bloodType, onChange]);

  return (
    <li className="form-line" data-type="control_radio">
      <label className="form-label form-label-top form-label-auto" aria-hidden="false">
        What is your blood type?
      </label>
      <div className="form-input-wide">
        <div className="form-multiple-column" data-columncount="2" role="group">
          <span className="form-radio-item">
            <input
              type="radio"
              className="form-radio"
              id="A+"
              name="bloodGroup"
              value="A+"
              onChange={() => setBloodType('A+')}
              checked={bloodType === 'A+'}
            />
            <label htmlFor="A+">A+</label>
          </span>
          <span className="form-radio-item">
            <input
              type="radio"
              className="form-radio"
              id="A-"
              name="bloodGroup"
              value="A-"
              onChange={() => setBloodType('A-')}
              checked={bloodType === 'A-'}
            />
            <label htmlFor="A-">A-</label>
          </span>
          <span className="form-radio-item">
            <input
              type="radio"
              className="form-radio"
              id="B+"
              name="bloodGroup"
              value="B+"
              onChange={() => setBloodType('B+')}
              checked={bloodType === 'B+'}
            />
            <label htmlFor="B+">B+</label>
          </span>
          <span className="form-radio-item">
            <input
              type="radio"
              className="form-radio"
              id="B-"
              name="bloodGroup"
              value="B-"
              onChange={() => setBloodType('B-')}
              checked={bloodType === 'B-'}
            />
            <label htmlFor="B-">B-</label>
          </span>
          <span className="form-radio-item">
            <input
              type="radio"
              className="form-radio"
              id="AB+"
              name="bloodGroup"
              value="AB+"
              onChange={() => setBloodType('AB+')}
              checked={bloodType === 'AB+'}
            />
            <label htmlFor="AB+">AB+</label>
          </span>
          <span className="form-radio-item">
            <input
              type="radio"
              className="form-radio"
              id="AB-"
              name="bloodGroup"
              value="AB-"
              onChange={() => setBloodType('AB-')}
              checked={bloodType === 'AB-'}
            />
            <label htmlFor="AB-">AB-</label>
          </span>
          <span className="form-radio-item">
            <input
              type="radio"
              className="form-radio"
              id="O+"
              name="bloodGroup"
              value="O+"
              onChange={() => setBloodType('O+')}
              checked={bloodType === 'O+'}
            />
            <label htmlFor="O+">O+</label>
          </span>
          <span className="form-radio-item">
            <input
              type="radio"
              className="form-radio"
              id="O-"
              name="bloodGroup"
              value="O-"
              onChange={() => setBloodType('O-')}
              checked={bloodType === 'O-'}
            />
            <label htmlFor="O-">O-</label>
          </span>
        </div>
      </div>
    </li>
  );
};

export default React.memo(BloodType);
