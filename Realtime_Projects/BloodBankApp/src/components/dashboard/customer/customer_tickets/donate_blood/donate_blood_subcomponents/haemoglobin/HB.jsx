import React from 'react';

const HB = ({ onChange }) => {
    console.log('HB')
    return (
        <li className="form-line form-line-column form-col-3">
            <label className="form-label form-label-top form-label-auto" aria-hidden="false">
                Hb
            </label>
            <div className="form-input-wide">
                <input
                    type="text"
                    name="hb"
                    className="form-textbox"
                    style={{ width: '310px' }}
                    size="310"
                    onChange={onChange}
                />
            </div>
        </li>
    );
};

export default React.memo(HB);
