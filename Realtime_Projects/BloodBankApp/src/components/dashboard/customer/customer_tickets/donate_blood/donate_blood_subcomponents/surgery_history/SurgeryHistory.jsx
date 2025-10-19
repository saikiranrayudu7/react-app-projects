import React, { useState, useEffect } from 'react';

const SurgeryHistory = ({ onChange }) => {
  console.log('SurgeryHistory');

  const [selectedSurgeryHistory, setSelectedSurgeryHistory] = useState([]);

  const handleChange = (e) => {
    const { value, checked } = e.target;

    // If "None of the above" is selected, deselect all other checkboxes
    if (value === 'None of the above') {
      setSelectedSurgeryHistory(checked ? ['None of the above'] : []);
    } else {
      // If any other checkbox is selected, update the state accordingly
      setSelectedSurgeryHistory((prevSurgeryHistory) => {
        if (checked) {
          // Add the selected surgery history if not already present
          return [...prevSurgeryHistory.filter((surgery) => surgery !== 'None of the above'), value];
        } else {
          // Remove the surgery history if already present
          return prevSurgeryHistory.filter((surgery) => surgery !== value);
        }
      });
    }
  };

  useEffect(() => {
    // Pass the updated values to the parent component
    onChange( selectedSurgeryHistory );
  }, [selectedSurgeryHistory, onChange]);

  const surgeryOptions = ['Major', 'Minor', 'Blood Transfusion'];

  return (
    <li className="form-line" data-type="control_checkbox" id="id_37">
      <label className="form-label form-label-top" id="label_37" aria-hidden="false">
        Is there any history of surgery or blood transfusion in the past six months?
      </label>
      <div className="form-input-wide" data-layout="full">
        <div className="form-single-column" role="group" aria-labelledby="label_37" data-component="checkbox">
          {/* Map over the surgery history array and render checkboxes */}
          {surgeryOptions.map((surgery, index) => (
            <span className="form-checkbox-item" key={index} style={index % 2 === 0 ? { clear: 'left' } : {}}>
              <input
                type="checkbox"
                aria-describedby="label_37"
                className="form-checkbox"
                id={`input_37_${index}`}
                name="surgeryHistory"
                value={surgery}
                onChange={handleChange}
                checked={selectedSurgeryHistory.includes(surgery)}
              />
              <label htmlFor={`input_37_${index}`} id={`label_input_37_${index}`}>
                {surgery}
              </label>
            </span>
          ))}
          {/* "None of the above" option */}
          <span className="form-checkbox-item">
            <input
              type="checkbox"
              aria-describedby="label_37"
              className="form-checkbox"
              id="input_37_none"
              name="surgeryHistory"
              value="None of the above"
              onChange={handleChange}
              checked={selectedSurgeryHistory.includes('None of the above')}
            />
            <label htmlFor="input_37_none" id="label_input_37_none">
              None of the above
            </label>
          </span>
        </div>
      </div>
    </li>
  );
};

export default React.memo(SurgeryHistory);
