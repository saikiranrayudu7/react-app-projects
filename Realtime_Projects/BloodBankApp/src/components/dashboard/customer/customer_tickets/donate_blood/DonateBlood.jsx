import React, { useCallback, useEffect, useState } from 'react';
import './DonateBlood.css'
import { Snackbar } from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import DonateBloodApi from '../../../../../services/DonateBloodApi';
import DonateBloodImage from '../../../../../assets/BloodDonate.png'
import { getUserInfo } from '../../../../../services/GetUserInfo';
import { useNavigate } from 'react-router-dom';
import BirthDate from './donate_blood_subcomponents/birth_date/BirthDate';
import Gender from './donate_blood_subcomponents/gender/Gender';
import Occupation from './donate_blood_subcomponents/occupation/Occupation';
import BloodType from './donate_blood_subcomponents/blood_type/BloodType';
import FullName from './donate_blood_subcomponents/fullname/FullName';
import PhoneNumber from './donate_blood_subcomponents/phone/PhoneNumber';
import Email from './donate_blood_subcomponents/email/Email';
import Address from './donate_blood_subcomponents/address/Address';
import Weight from './donate_blood_subcomponents/weight/Weight';
import Pulse from './donate_blood_subcomponents/pulse/Pulse';
import BP from './donate_blood_subcomponents/blood_pressure/BP';
import HB from './donate_blood_subcomponents/haemoglobin/HB';
import Temperature from './donate_blood_subcomponents/temperature/Temperature';
import DonatedPreviously from './donate_blood_subcomponents/donated_previously/DonatedPreviously';
import RecentActivities from './donate_blood_subcomponents/recent_activities/RecentActivities';
import Diseases from './donate_blood_subcomponents/diseases/Diseases';
import Medications from './donate_blood_subcomponents/medications/Medications';
import SurgeryHistory from './donate_blood_subcomponents/surgery_history/SurgeryHistory';
import { getStates, getDistricts, getTowns, getSamithis } from '../../../../../services/LocationData';
import State from './donate_blood_subcomponents/select_samithi/state/State';
import District from './donate_blood_subcomponents/select_samithi/district/District';
import Town from './donate_blood_subcomponents/select_samithi/town/Town';
import Samithi from './donate_blood_subcomponents/select_samithi/samithi/Samithi';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const DonateBlood = () => {
  console.log('Donate Blood');

  const donateBloodApi = new DonateBloodApi();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const [bloodGroup, setBloodGroup] = useState('');
  const [fullName, setFullName] = useState({
    first: '',
    last: '',
  });
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [occupation, setOccupation] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // Use the API functions to fetch dynamic location data
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [towns, setTowns] = useState([]);
  const [samithis, setSamithis] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedTown, setSelectedTown] = useState('');
  const [selectedSamithi, setSelectedSamithi] = useState('');

  const [address, setAddress] = useState({
    addrLine1: '',
    addrLine2: '',
    city: '',
    state: '',
    postal: '',
  })
  const [weight, setWeight] = useState('');
  const [pulse, setPulse] = useState('');
  const [hb, setHb] = useState('');
  const [bp, setBp] = useState('');
  const [temperature, setTemperature] = useState('');

  const [previouslyDonatedData, setPreviouslyDonatedData] = useState({
    donatedPreviously: '',
    lastDonationDate: '',
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [diseases, setDiseases] = useState([]);
  const [medications, setMedications] = useState([]);
  const [surgeryHistory, setSurgeryHistory] = useState([]);
  const status = "Waiting for Approval";

  // Fetch states when the component mounts
  useEffect(() => {
    const fetchStates = async () => {
      try {
        setLoading(true);
        const response = await getStates();
        setStates(response);
      } catch (error) {
        console.error('Error fetching states:', error.message);
      } finally {
        setLoading(false);
      }
    };

    // Fetch states when the component mounts
    fetchStates();
  }, []);

  // Fetch districts when a state is selected
  useEffect(() => {
    const fetchDistricts = async () => {
      try {
        setLoading(true);

        const response = await getDistricts(selectedState);
        console.log('Response:', response);
        setDistricts(response);
      } catch (error) {
        console.error('Error fetching districts:', error.message);
      } finally {
        setLoading(false);
      }
    };

    // Fetch districts only if a state is selected
    if (selectedState) {
      fetchDistricts();
    }
  }, [selectedState]);

  // Fetch towns when a district is selected
  useEffect(() => {
    const fetchTowns = async () => {
      try {
        setLoading(true);
        const response = await getTowns(selectedDistrict);
        setTowns(response);
      } catch (error) {
        console.error('Error fetching towns:', error.message);
      } finally {
        setLoading(false);
      }
    };

    // Fetch towns only if a district is selected
    if (selectedDistrict) {
      fetchTowns();
    }
  }, [selectedDistrict]);

  // Fetch samithis when a town is selected
  useEffect(() => {
    const fetchSamithis = async () => {
      try {
        setLoading(true);
        const response = await getSamithis(selectedTown);
        setSamithis(response);
      } catch (error) {
        console.error('Error fetching samithis:', error.message);
      } finally {
        setLoading(false);
      }
    };

    // Fetch samithis only if a town is selected
    if (selectedTown) {
      fetchSamithis();
    }
  }, [selectedTown]);

  const handleBloodGroupChange = useCallback((value) => {
    setBloodGroup(value);
  }, []);

  const handleOccupationChange = useCallback((value) => {
    setOccupation(value);
  }, []);

  const handleAddressChange = useCallback((field, value) => {
    setAddress((prevAddress) => ({
      ...prevAddress,
      [field]: value,
    }));
  }, []);

  const handleWeightChange = useCallback((value) => {
    setWeight(value);
  }, []);

  const handlePulseChange = useCallback((value) => {
    setPulse(value);
  }, []);

  const handleHbChange = useCallback((value) => {
    setHb(value);
  }, []);

  const handleBpChange = useCallback((value) => {
    setBp(value);
  }, []);

  const handleTemperatureChange = useCallback((value) => {
    setTemperature(value);
  }, []);

  const handleDonationChange = useCallback(({ donatedPreviously, lastDonationDate }) => {
    setPreviouslyDonatedData((prevData) => ({
      ...prevData,
      donatedPreviously,
      lastDonationDate,
    }));
  }, []);

  const handleRecentActivitiesChange = useCallback((value) => {
    setRecentActivities(value);
  }, []);

  const handleDiseasesChange = useCallback((value) => {
    setDiseases(value);
  }, []);

  const handleMedicationsChange = useCallback((value) => {
    setMedications(value);
  }, []);

  const handleSurgeryChange = useCallback((value) => {
    setSurgeryHistory(value);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    // Validate form fields before submitting (you can add your own validation logic)

    // In handleSubmit function of DonateBlood component
    console.log('Selected State in DonateBlood:', selectedState);
    console.log('Selected District in DonateBlood:', selectedDistrict);
    console.log('Selected Town in DonateBlood:', selectedTown);
    console.log('Selected Samithi in DonateBlood:', selectedSamithi);

    try {
      // Create a data object with all the form fields
      const formData = {
        bloodGroup,
        fullName,
        dob,
        gender,
        occupation,
        phone,
        email,
        selectedState,
        selectedDistrict,
        selectedTown,
        selectedSamithi,
        address,
        weight: weight.target.value,
        pulse: pulse.target.value,
        hb: hb.target.value,
        bp: bp.target.value,
        temperature: temperature.target.value,
        previouslyDonatedData,
        recentActivities,
        diseases,
        medications,
        surgeryHistory,
        status,
      };

      console.log('FormData:', formData);

      // Call your API to submit the form data
      await donateBloodApi.addTicket(formData);

      // Show success snackbar
      setSnackbarSeverity('success');
      setSnackbarMessage('Blood donation submitted successfully!');
      setOpenSnackbar(true);

      // Delay the navigation and form reset for 3 seconds
      setTimeout(() => {
        // Reset the form
        // Assuming you have a resetForm function to reset your form fields
        resetForm();

        // Navigate to the desired route
        navigate('/dashboard/donateBloodInProgress');
      }, 3000);
    } catch (error) {
      // Show error snackbar
      setSnackbarSeverity('error');
      setSnackbarMessage('Error submitting blood donation. Please try again.');
      setOpenSnackbar(true);

      console.error('Error submitting blood donation:', error.message);
    }
  };

  const resetForm = () => {
    setBloodGroup('');
    setFullName('');
    setDob('');
    setGender('');
    setOccupation('');
    setPhone('');
    setEmail('');
    setAddress({
      addrLine1: '',
      addrLine2: '',
      city: '',
      state: '',
      postal: '',
    });
    setWeight('');
    setPulse('');
    setHb('');
    setBp('');
    setTemperature('');
    setPreviouslyDonatedData({
      donatedPreviously: '',
      lastDonationDate: '',
    });
    setRecentActivities([]);
    setDiseases([]);
    setMedications([]);
    setSurgeryHistory([]);
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getUserInfo();
        console.log('UserData:', userData);

        setFullName((prevFullName) => ({
          ...prevFullName,
          first: userData.first,
          last: userData.last,
        }));
        setEmail(userData.email);
        setPhone(userData.phone);
        setDob(userData.dob);
        setGender(userData.gender);
      } catch (error) {
        console.error('Error fetching user information:', error.message);
      }
    };

    if (!email) {
      fetchUser();
    }
  }, [email]);

  return (
    <form onSubmit={(e) => handleSubmit(e)}>
      <div role='main' className="form-all">

        <ul className="form-section page-section" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          <li
            className="form-input-wide"
            data-type="control_head"
          >
            <div style={{ display: 'table', width: '100%' }}>
              <div
                className="form-header-group hasImage header"
                data-imagealign="Left"
              >
                <div className="header-logo">
                  <img
                    src={DonateBloodImage}
                    alt="Blood Donation Form"
                    width="340"
                    className="header-logo-left"
                  />
                </div>
                <div className="header-text httal htvam">
                  <h1
                    id="header_48"
                    className="form-header"
                    data-component="header"
                  >
                    Blood Donation Form
                  </h1>
                  <div
                    id="subHeader_48"
                    className="form-subHeader"
                  >
                    Confidential - Please answer the following questions
                    correctly. This will help to protect you and the patient who
                    receives your blood.
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ul>

        <BloodType onChange={handleBloodGroupChange} />
        <FullName values={fullName} />

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <PhoneNumber values={phone} />
          <Email values={email} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <BirthDate values={dob} />
          <Occupation onChange={handleOccupationChange} />
        </div>

        <Gender values={gender} />


        <div>
          <label className="form-label form-label-top form-label-auto form-line form-line-column form-col-2" aria-hidden="false">
            Select Where you want to donate blood
          </label>

          <div className="form-container" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <State
              states={states}
              selectedState={selectedState}
              onSelectState={setSelectedState}
            />
            <District
              districts={districts}
              selectedDistrict={selectedDistrict}
              onSelectDistrict={setSelectedDistrict}
            />
            <Town
              towns={towns}
              selectedTown={selectedTown}
              onSelectTown={setSelectedTown}
            />
            <Samithi
              samithis={samithis}
              selectedSamithi={selectedSamithi}
              onSelectSamithi={setSelectedSamithi}
            />
          </div>
        </div>



        <Address address={address} onChange={handleAddressChange} />

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Weight onChange={handleWeightChange} />
          <Pulse onChange={handlePulseChange} />
          <HB onChange={handleHbChange} />
          <BP onChange={handleBpChange} />
          <Temperature onChange={handleTemperatureChange} />
        </div>

        <DonatedPreviously onChange={handleDonationChange} />
        <RecentActivities onChange={handleRecentActivitiesChange} />
        <Diseases onChange={handleDiseasesChange} />
        <Medications onChange={handleMedicationsChange} />
        <SurgeryHistory onChange={handleSurgeryChange} />

        {/* Submit button */}
        <li className="form-line">
          <div className="form-input-wide" data-layout="full">
            <div data-align="auto" className="form-buttons-wrapper header form-buttons-auto jsTest-button-wrapperField">
              <button
                type="submit"
                className="form-submit-button form-submit-button-gray-900 submit-button jf-form-buttons jsTest-submitField"
              >
                Submit
              </button>
            </div>
          </div>
        </li>

        <Snackbar
          open={openSnackbar}
          autoHideDuration={6000}
          onClose={() => setOpenSnackbar(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={() => setOpenSnackbar(false)}
            severity={snackbarSeverity}
            sx={{ width: '100%', bottom: 0, left: '50%', transform: 'translateX(-50%)' }}
          >
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </div>
    </form>
  );
};

export default React.memo(DonateBlood);
