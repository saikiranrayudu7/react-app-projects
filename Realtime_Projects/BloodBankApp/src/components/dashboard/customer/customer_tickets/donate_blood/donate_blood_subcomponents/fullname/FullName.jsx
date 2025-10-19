// FullNameField.jsx
import React from 'react';

const FullName = ({ values }) => {
  console.log('Fullname');

  return (
    <li className="form-line">
      <label className="form-label form-label-top" aria-hidden="false">
        Full Name
      </label>
      <div className="form-input-wide">
        <div data-wrapper-react="true">
          <span className="form-sub-label-container" style={{ verticalAlign: 'top' }}>
            <label className="form-sub-label" style={{ minHeight: '13px' }}>
              First Name
            </label>
            <input
              type="text"
              name="fullName.first"
              className="form-textbox"
              value={values.first}
              readOnly
              disabled
            />
          </span>
          <span className="form-sub-label-container" style={{ verticalAlign: 'top' }}>
            <label className="form-sub-label" style={{ minHeight: '13px' }}>
              Last Name
            </label>
            <input
              type="text"
              name="fullName.last"
              className="form-textbox"
              value={values.last}
              readOnly
              disabled
            />
          </span>
        </div>
      </div>
    </li>
  );
};

export default React.memo(FullName);
