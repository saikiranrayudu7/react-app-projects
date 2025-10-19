// EmailField.jsx
import React from 'react';

const Email = ({ values }) => {
  console.log('Email');

  return (
    <li className="form-line form-line-column form-col-4">
      <label className="form-label form-label-top form-label-auto" aria-hidden="false">
        Email
      </label>
      <div className="form-input-wide" data-layout="half">
        <span className="form-sub-label-container" style={{ verticalAlign: 'top' }}>
          <input
            type="email"
            name="email"
            className="form-textbox validate[Email]"
            style={{ width: '310px' }}
            value={values}
            disabled
          />
        </span>
      </div>
    </li>
  );
};

export default React.memo(Email);
