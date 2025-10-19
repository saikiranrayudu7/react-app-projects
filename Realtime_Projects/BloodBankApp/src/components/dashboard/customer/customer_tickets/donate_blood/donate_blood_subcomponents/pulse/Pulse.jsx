import React from 'react';

const Pulse = ({ onChange }) => {
    console.log('Pulse')
    return (
        <li className="form-line form-line-column form-col-2">
            <label className="form-label form-label-top form-label-auto" aria-hidden="false">
                Pulse
            </label>
            <div className="form-input-wide">
                <input
                    type="text"
                    name="pulse"
                    className="form-textbox"
                    style={{ width: '310px' }}
                    size="310"
                    onChange={onChange}
                />
            </div>
        </li>
    );
};

export default React.memo(Pulse);
