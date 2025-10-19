// PhoneNumberField.jsx
import React from 'react';

const PhoneNumber = ({ values }) => {
  console.log('Phone');

  return (
    <li className="form-line form-line-column form-col-3">
      <label className="form-label form-label-top form-label-auto">
        Phone Number
      </label>
      <div className="form-input-wide" data-layout="half">
        <span className="form-sub-label-container" style={{ verticalAlign: 'top' }}>
          <input
            type='tel'
            name="phone"
            className="form-textbox validate[Fill Mask]"
            style={{ width: '310px' }}
            placeholder="Enter 10 digit phone number"
            aria-label="label_55 sublabel_55_masked"
            value={values}
            disabled
          />
        </span>
      </div>
    </li>
  );
};

export default React.memo(PhoneNumber);
