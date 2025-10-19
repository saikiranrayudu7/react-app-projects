import React from 'react';

const Temperature = ({ onChange }) => {
  console.log('Temperature')
    return (
        <li className="form-line form-line-column form-col-4">
            <label className="form-label form-label-top form-label-auto" aria-hidden="false">
              Temperature
            </label>
            <div className="form-input-wide">
              <input
                type="text"
                name="temperature"
                className="form-textbox"
                style={{ width: '310px' }}
                size="310"
                onChange={onChange}
              />
            </div>
          </li>
    );
};

export default React.memo(Temperature);
