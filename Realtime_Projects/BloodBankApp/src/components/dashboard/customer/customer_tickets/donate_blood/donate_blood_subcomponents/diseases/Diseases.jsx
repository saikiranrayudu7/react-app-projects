import React, { useState, useEffect } from 'react';

const Diseases = ({ onChange }) => {
  console.log('Diseases');

  const [selectedDiseases, setSelectedDiseases] = useState([]);

  const handleChange = (e) => {
    const { value, checked } = e.target;

    // If "None of the above" is selected, deselect all other checkboxes
    if (value === 'None of the above') {
      setSelectedDiseases(checked ? ['None of the above'] : []);
    } else {
      // If any other checkbox is selected, update the state accordingly
      setSelectedDiseases((prevDiseases) => {
        if (checked) {
          // Add the selected disease if not already present
          return [...prevDiseases.filter((disease) => disease !== 'None of the above'), value];
        } else {
          // Remove the disease if already present
          return prevDiseases.filter((disease) => disease !== value && disease !== 'None of the above');
        }
      });
    }
  };

  useEffect(() => {
    // Pass the updated values to the parent component
    onChange(selectedDiseases);
  }, [selectedDiseases, onChange]);

  const diseases = [
    'Heart Disease',
    'Cancer/Malignant Disease',
    'Diabetes',
    'Hepatitis B/C',
    'Sexually Transmitted Diseases',
    'Typhoid (last one year) (Antay joro)',
    'Lung Disease',
    'Tuberculosis',
    'Allergic Disease',
    'Kidney Disease',
    'Epilepsy (Charay rog)',
    'Abnormal Bleeding Tendency',
    'Jaundice (last one year)',
    'Malaria (six months)',
    'Fainting Spells',
  ];

  return (
    <li className="form-line" data-type="control_checkbox" id="id_34">
      <label className="form-label form-label-top" id="label_34" aria-hidden="false">
        Do you suffer from or have suffered from any of the following diseases?
      </label>
      <div className="form-input-wide" data-layout="full">
        <div className="form-multiple-column" data-columncount="2" role="group" aria-labelledby="label_34" data-component="checkbox">
          {/* Map over the diseases array and render checkboxes */}
          {diseases.map((disease, index) => (
            <span className="form-checkbox-item" key={index} style={index % 2 === 0 ? { clear: 'left' } : {}}>
              <input
                type="checkbox"
                aria-describedby="label_34"
                className="form-checkbox"
                id={`input_34_${index}`}
                name="diseases"
                value={disease}
                onChange={handleChange}
                checked={selectedDiseases.includes(disease)}
              />
              <label htmlFor={`input_34_${index}`} id={`label_input_34_${index}`}>
                {disease}
              </label>
            </span>
          ))}
          {/* "None of the above" option */}
          <span className="form-checkbox-item">
            <input
              type="checkbox"
              aria-describedby="label_34"
              className="form-checkbox"
              id="input_34_none"
              name="diseases"
              value="None of the above"
              onChange={handleChange}
              checked={selectedDiseases.includes('None of the above')}
            />
            <label htmlFor="input_34_none" id="label_input_34_none">
              None of the above
            </label>
          </span>
        </div>
      </div>
    </li>
  );
};

export default React.memo(Diseases);
