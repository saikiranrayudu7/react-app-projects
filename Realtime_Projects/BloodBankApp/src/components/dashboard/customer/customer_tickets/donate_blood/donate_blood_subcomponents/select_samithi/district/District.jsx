import React from 'react';

const District = ({ districts, selectedDistrict, onSelectDistrict }) => {
  return (
    <li className="form-line form-line-column form-col-2">
      <label className="form-label form-label-top form-label-auto" aria-hidden="false">
        District
      </label>
      <div id="cid_56" className="form-input-wide" data-layout="half">
        <select
          name="state"
          className="form-dropdown"
          style={{ width: '310px' }}
          value={selectedDistrict}
          onChange={e => onSelectDistrict(e.target.value)}
        >
          <option value="">Select District</option>
          {districts.map(option => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
      </div>
    </li>
  );
};

export default React.memo(District);
