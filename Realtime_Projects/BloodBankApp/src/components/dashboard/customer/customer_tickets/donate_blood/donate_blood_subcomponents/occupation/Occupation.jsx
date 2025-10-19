import React from 'react';

const Occupation = ({ onChange }) => {
  console.log("Occupation");

  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <li className="form-line form-line-column form-col-2">
      <label className="form-label form-label-top form-label-auto" aria-hidden="false">
        Occupation
      </label>
      <div id="cid_56" className="form-input-wide" data-layout="half">
        <input
          type="text"
          name="occupation"
          data-type="input-textbox"
          className="form-textbox"
          style={{ width: '310px' }}
          size="310"
          data-component="textbox"
          aria-labelledby="label_56"
          onChange={handleChange}
        />
      </div>
    </li>
  );
};

export default React.memo(Occupation);
