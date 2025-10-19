import React, { useState, useEffect } from 'react';

const Medications = ({ onChange }) => {
  console.log('Medications');

  const [selectedMedications, setSelectedMedications] = useState([]);

  const handleChange = (e) => {
    const { value, checked } = e.target;

    // If "None of the above" is selected, deselect all other checkboxes
    if (value === 'None of the above') {
      setSelectedMedications(checked ? ['None of the above'] : []);
    } else {
      // If any other checkbox is selected, update the state accordingly
      setSelectedMedications((prevMedications) => {
        if (checked) {
          // Add the selected medication if not already present
          return [...prevMedications.filter((medication) => medication !== 'None of the above'), value];
        } else {
          // Remove the medication if already present
          return prevMedications.filter((medication) => medication !== value);
        }
      });
    }
  };

  useEffect(() => {
    // Pass the updated values to the parent component
    onChange( selectedMedications );
  }, [selectedMedications, onChange]);

  const medications = [
    'Antibiotics',
    'Steroids',
    'Aspirin',
    'Vaccinations',
    'Alcohol',
    'Dog bite Rabies vaccine (1 year)',
  ];

  return (
    <li className="form-line" data-type="control_checkbox" id="id_35">
      <label className="form-label form-label-top" id="label_35" aria-hidden="false">
        Are you taking or have you taken any of these in the past 72 hours?
      </label>
      <div className="form-input-wide" data-layout="full">
        <div className="form-single-column" role="group" aria-labelledby="label_35" data-component="checkbox">
          {/* Map over the medications array and render checkboxes */}
          {medications.map((medication, index) => (
            <span className="form-checkbox-item" key={index} style={index % 2 === 0 ? { clear: 'left' } : {}}>
              <input
                type="checkbox"
                aria-describedby="label_35"
                className="form-checkbox"
                id={`input_35_${index}`}
                name="medications"
                value={medication}
                onChange={handleChange}
                checked={selectedMedications.includes(medication)}
              />
              <label htmlFor={`input_35_${index}`} id={`label_input_35_${index}`}>
                {medication}
              </label>
            </span>
          ))}
          {/* "None of the above" option */}
          <span className="form-checkbox-item">
            <input
              type="checkbox"
              aria-describedby="label_35"
              className="form-checkbox"
              id="input_35_none"
              name="medications"
              value="None of the above"
              onChange={handleChange}
              checked={selectedMedications.includes('None of the above')}
            />
            <label htmlFor="input_35_none" id="label_input_35_none">
              None of the above
            </label>
          </span>
        </div>
      </div>
    </li>
  );
};

export default React.memo(Medications);
