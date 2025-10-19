import React, { useState, useEffect } from 'react';

const DonatedPreviously = ({ onChange }) => {
  const [donatedPreviously, setDonatedPreviously] = useState('');
  const [lastDonationDate, setLastDonationDate] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'donatedPreviously') {
      setDonatedPreviously(value);
    } else if (name === 'lastDonationDate') {
      setLastDonationDate(value);
    }

    // Pass the updated values to the parent component
    onChange({ donatedPreviously, lastDonationDate: value });
  };

  useEffect(() => {
    // Perform any side effects or validations when 'donatedPreviously' changes
    if (donatedPreviously === 'No') {
      const noPreviousDonationValue = 'No record of past donations';
      setLastDonationDate(noPreviousDonationValue);
      onChange({ donatedPreviously, lastDonationDate: noPreviousDonationValue });
    } else {
      // If 'Yes' is selected, reset to an empty string
      setLastDonationDate('');
      onChange({ donatedPreviously, lastDonationDate: '' });
    }
  }, [donatedPreviously, onChange]);

  return (
    <>
      <li className="form-line form-line-column form-col-6">
        <label className="form-label form-label-top form-label-auto" aria-hidden="false">
          Have you donated previously?
        </label>
        <div className="form-input-wide">
          <div className="form-single-column" role="group">
            <span className="form-radio-item">
              <input
                type="radio"
                className="form-radio"
                id="donatedPreviouslyYes"
                name="donatedPreviously"
                value="Yes"
                onChange={handleChange}
                checked={donatedPreviously === 'Yes'}
              />
              <label htmlFor="donatedPreviouslyYes">Yes</label>
            </span>
            <span className="form-radio-item">
              <input
                type="radio"
                className="form-radio"
                id="donatedPreviouslyNo"
                name="donatedPreviously"
                value="No"
                onChange={handleChange}
                checked={donatedPreviously === 'No'}
              />
              <label htmlFor="donatedPreviouslyNo">No</label>
            </span>
          </div>
        </div>
      </li>

      {donatedPreviously === 'Yes' && (
        <li className="form-line">
          <label className="form-label form-label-top" aria-hidden="false">
            What was the last time you donated blood?
          </label>
          <div className="form-input-wide" data-layout="half">
            <span className="form-sub-label-container" style={{ verticalAlign: 'top' }}>
              <label className="form-sub-label" htmlFor="lastDonationDate" style={{ minHeight: '13px' }}>
                Date
              </label>
              <input
                type="date"
                className="form-textbox"
                id="lastDonationDate"
                name="lastDonationDate"
                onChange={handleChange}
                value={lastDonationDate}
              />
            </span>
          </div>
        </li>
      )}
    </>
  );
};

export default React.memo(DonatedPreviously);
