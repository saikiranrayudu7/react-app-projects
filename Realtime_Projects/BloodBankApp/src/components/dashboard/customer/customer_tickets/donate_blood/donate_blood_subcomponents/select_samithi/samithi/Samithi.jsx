import React from 'react';

const Samithi = ({ samithis, selectedSamithi, onSelectSamithi }) => {
  return (
    <li className="form-line form-line-column form-col-2">
      <label className="form-label form-label-top form-label-auto" aria-hidden="false">
        Samithi
      </label>
      <div id="cid_56" className="form-input-wide" data-layout="half">
        <select
          name="state"
          className="form-dropdown"
          style={{ width: '310px' }}
          value={selectedSamithi}
          onChange={e => onSelectSamithi(e.target.value)}
        >
          <option value="">Select Samithi</option>
          {samithis.map(option => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
      </div>
    </li>
  );
};

export default React.memo(Samithi);
