import React from 'react';

const Weight = ({ onChange }) => {
    console.log('Weight')
    return (
        <li className="form-line form-line-column form-col-1">
            <label className="form-label form-label-top form-label-auto" aria-hidden="false">
                Weight
            </label>
            <div className="form-input-wide">
                <input
                    type="text"
                    name="weight"
                    className="form-textbox"
                    style={{ width: '310px' }}
                    size="310"
                    onChange={onChange}
                />
            </div>
        </li>
    );
};

export default React.memo(Weight);
