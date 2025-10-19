import React, { useEffect, useState } from 'react';

const RecentActivities = ({ onChange }) => {
  console.log('Recent Activities');

  const [recentActivities, setRecentActivities] = useState([]);

  const handleChange = (e) => {
    const { value, checked } = e.target;
  
    // If "None of the above" is selected, deselect all other checkboxes
    if (value === 'None of the above') {
      setRecentActivities(checked ? ['None of the above'] : []);
    } else {
      // If any other checkbox is selected, update the state accordingly
      setRecentActivities((prevActivities) => {
        if (checked) {
          // Add the selected activity if not already present
          return [...prevActivities.filter((activity) => activity !== 'None of the above'), value];
        } else {
          // Remove the activity if already present
          return prevActivities.filter((activity) => activity !== value && activity !== 'None of the above');
        }
      });
    }
  };  

  useEffect(() => {
    // Pass the updated values to the parent component
    onChange(recentActivities);
  }, [recentActivities, onChange]);

  const activities = ['Tattooing', 'Ear piercing', 'Dental extraction'];

  return (
    <li className="form-line" data-type="control_checkbox" id="id_33">
      <label className="form-label form-label-top" id="label_33" aria-hidden="false">
        In the last six months have you had any of the following?
      </label>
      <div className="form-input-wide" data-layout="full">
        <div className="form-single-column" role="group" aria-labelledby="label_33" data-component="checkbox">
          {/* Map over the activities array and render checkboxes */}
          {activities.map((activity, index) => (
            <div key={index} className="form-checkbox-item">
              <input
                type="checkbox"
                aria-describedby="label_33"
                className="form-checkbox"
                id={`input_33_${index}`}
                name="recentActivities"
                value={activity}
                onChange={handleChange}
                checked={recentActivities.includes(activity)}
              />
              <label htmlFor={`input_33_${index}`} id={`label_input_33_${index}`}>
                {activity}
              </label>
            </div>
          ))}
          {/* "None of the above" option */}
          <div className="form-checkbox-item">
            <input
              type="checkbox"
              aria-describedby="label_33"
              className="form-checkbox"
              id="input_33_none"
              name="recentActivities"
              value="None of the above"
              onChange={handleChange}
              checked={recentActivities.includes('None of the above')}
            />
            <label htmlFor="input_33_none" id="label_input_33_none">
              None of the above
            </label>
          </div>
        </div>
      </div>
    </li>
  );
};

export default React.memo(RecentActivities);
