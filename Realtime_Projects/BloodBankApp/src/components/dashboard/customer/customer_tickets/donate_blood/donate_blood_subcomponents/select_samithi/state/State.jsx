import React from 'react';

const State = ({ states, selectedState, onSelectState }) => {
  return (
    <li className="form-line form-line-column form-col-2">
      <label className="form-label form-label-top form-label-auto" aria-hidden="false">
        State
      </label>
      <div id="cid_56" className="form-input-wide" data-layout="half">
        <select
          name="state"
          className="form-dropdown"
          style={{ width: '310px' }}
          value={selectedState}
          onChange={e => onSelectState(e.target.value)}
        >
          <option value="">Select State</option>
          {states.map(option => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
      </div>
    </li>
  );
};

export default React.memo(State);
