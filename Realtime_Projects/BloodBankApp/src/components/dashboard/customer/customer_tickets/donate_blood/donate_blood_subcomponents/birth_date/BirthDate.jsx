// BirthDate.jsx
import React from "react";
// BirthDate.jsx
const BirthDate = ({ values }) => {
  console.log('Birth');

  return (
    <li className="form-line form-line-column form-col-3">
      <label className="form-label form-label-top form-label-auto">
        Date of Birth
      </label>
      <div className="form-input-wide" data-layout="half">
        <span className="form-sub-label-container" style={{ verticalAlign: 'top' }}>
          <input
            type="text"
            name="dob"
            className="form-dropdown"
            aria-labelledby="label_11 sublabel_11_month sublabel_11_day sublabel_11_year"
            value={values}
            disabled
          />
        </span>
      </div>
    </li>
  );
};

export default React.memo(BirthDate);
