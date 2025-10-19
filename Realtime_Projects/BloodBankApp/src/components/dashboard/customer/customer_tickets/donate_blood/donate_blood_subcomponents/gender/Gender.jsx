import React from 'react';

const Gender = ({ values }) => {
  console.log('Gender - values:', values);

  const isMale = values.includes('male');
  const isFemale = values.includes('female');

  return (
    <li className="form-line form-line-column form-col-1" data-type="control_checkbox" id="gender-field">
      <label className="form-label form-label-top" id="gender-label" aria-hidden="false">
        Gender
      </label>
      <div id="gender-container" className="form-input-wide" data-layout="full">
        <div className="form-multiple-column" data-columncount="2" role="group" aria-labelledby="gender-label" data-component="checkbox">
          <span className="form-checkbox-item">
            <span className="dragger-item"></span>
            <input
              type="radio"
              aria-describedby="gender-label"
              className="form-radio"
              id="male-radio"
              name="gender"
              value="Male"
              checked={isMale}
              disabled={isMale}
              readOnly
            />
            <label htmlFor="male-radio" id="male-label">
              Male
            </label>
          </span>
          <span className="form-checkbox-item">
            <span className="dragger-item"></span>
            <input
              type="radio"
              aria-describedby="gender-label"
              className="form-radio"
              id="female-radio"
              name="gender"
              value="Female"
              checked={isFemale}
              disabled={isFemale}
              readOnly
            />
            <label htmlFor="female-radio" id="female-label">
              Female
            </label>
          </span>
        </div>
      </div>
    </li>
  );
};

export default React.memo(Gender);
