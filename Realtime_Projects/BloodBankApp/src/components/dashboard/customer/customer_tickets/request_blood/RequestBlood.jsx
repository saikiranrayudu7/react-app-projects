import React from 'react'
import { useFormik } from 'formik';

function RequestBlood() {

  const RequestBloodForm = useFormik({
    initialValues: {
      patientName: {
        first: '',
        last: '',
      },
      age: '',
      bloodGroup: '',
      hospital: '',
      contactPerson: {
        name: '',
        relationship: '',
        phone: '',
      },
      doctorName: '',
      doctorContact: '',
      urgency: '',
      reason: '',
      additionalInfo: '',
      address: {
        hospitalAddrLine1: '',
        hospitalAddrLine2: '',
        city: '',
        state: '',
        postal: '',
      },
      contactPreference: '',
      dateNeeded: '',
      timeNeeded: '',
    },
    //validate, // You can define your validation function here
    //onSubmit, // Your submit function
  });

  
  return (
    <div>RequestBlood</div>
  )
}

export default RequestBlood