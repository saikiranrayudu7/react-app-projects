import React from 'react';

const Town = ({ towns, selectedTown, onSelectTown }) => {
  return (
    <li className="form-line form-line-column form-col-2">
      <label className="form-label form-label-top form-label-auto" aria-hidden="false">
        Town
      </label>
      <div id="cid_56" className="form-input-wide" data-layout="half">
        <select
          name="state"
          className="form-dropdown"
          style={{ width: '310px' }}
          value={selectedTown}
          onChange={e => onSelectTown(e.target.value)}
        >
          <option value="">Select Town</option>
          {towns.map(option => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
      </div>
    </li>
  );
};

export default React.memo(Town);
