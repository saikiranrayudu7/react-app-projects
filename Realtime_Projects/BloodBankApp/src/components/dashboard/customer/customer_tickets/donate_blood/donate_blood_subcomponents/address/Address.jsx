// AddressField.jsx
import React from 'react';

const Address = ({ address, onChange }) => {
  console.log('Address')
  return (
    <li className="form-line" data-type="control_address">
      <label className="form-label form-label-top form-label-auto" aria-hidden="false">
        Address
      </label>
      <div className="form-input-wide" data-layout="full">
        <div summary="" className="form-address-table jsTest-addressField">
          {/* Street Address Line 1 */}
          <div className="form-address-line-wrapper jsTest-address-line-wrapperField">
            <span className="form-address-line form-address-street-line jsTest-address-lineField">
              <span className="form-sub-label-container" style={{ verticalAlign: 'top' }}>
                <label className="form-sub-label" style={{ minHeight: '13px' }}>Street Address Line 1</label>
                <input
                  type="text"
                  className="form-textbox form-address-line"
                  name="address.addrLine1"
                  value={address.addrLine1}
                  onChange={(e) => onChange('addrLine1', e.target.value)}
                />
              </span>
            </span>
          </div>

          {/* Street Address Line 2 */}
          <div className="form-address-line-wrapper jsTest-address-line-wrapperField">
            <span className="form-address-line form-address-street-line jsTest-address-lineField">
              <span className="form-sub-label-container" style={{ verticalAlign: 'top' }}>
                <label className="form-sub-label" style={{ minHeight: '13px' }}>Street Address Line 2</label>
                <input
                  type="text"
                  className="form-textbox form-address-line"
                  name="address.addrLine2"
                  value={address.addrLine2}
                  onChange={(e) => onChange('addrLine2', e.target.value)}
                />
              </span>
            </span>
          </div>

          {/* City, State/Province, Postal/Zip Code */}
          <div className="form-address-line-wrapper jsTest-address-line-wrapperField">
            <span className="form-address-line form-address-city-line jsTest-address-lineField">
              <span className="form-sub-label-container" style={{ verticalAlign: 'top' }}>
                <label className="form-sub-label" style={{ minHeight: '13px' }}>City</label>
                <input
                  type="text"
                  name="address.city"
                  className="form-textbox form-address-city"
                  value={address.city}
                  onChange={(e) => onChange('city', e.target.value)}
                />
              </span>
            </span>

            <span className="form-address-line form-address-state-line jsTest-address-lineField">
              <span className="form-sub-label-container" style={{ verticalAlign: 'top' }}>
                <label className="form-sub-label" style={{ minHeight: '13px' }}>State / Province</label>
                <input
                  type="text"
                  name="address.state"
                  className="form-textbox form-address-state"
                  value={address.state}
                  onChange={(e) => onChange('state', e.target.value)}
                />
              </span>
            </span>

            <span className="form-address-line form-address-zip-line jsTest-address-lineField">
              <span className="form-sub-label-container" style={{ verticalAlign: 'top' }}>
                <label className="form-sub-label" style={{ minHeight: '13px' }}>Postal / Zip Code</label>
                <input
                  type="text"
                  name="address.postal"
                  className="form-textbox form-address-postal"
                  value={address.postal}
                  onChange={(e) => onChange('postal', e.target.value)}
                />
              </span>
            </span>
          </div>
        </div>
      </div>
    </li>
  );
};

export default React.memo(Address);
