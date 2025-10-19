import React, { useEffect, useState } from 'react';
import './AdminDonateBloodRequest.css';
import AdminDonateBloodRquestsApi from '../../../../../services/AdminDonateBloodRquestsApi';
import { getDistrict, getSamithi, getState, getTown } from '../../../../../services/AdminAuthenticationApi';

const AdminDonateBloodRequest = () => {
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const adminDonateBloodRquestsApi = new AdminDonateBloodRquestsApi();
  
    const fetchData = async () => {
      try {
        // Fetch the location parameters from localStorage
        const state = getState();
        const district = getDistrict();
        const town = getTown();
        const samithi = getSamithi();
  
        const ticketsData = await adminDonateBloodRquestsApi.getUserTicketsToAdmin(state, district, town, samithi);
        console.log('Tickets Data:', ticketsData); // Log the entire object
  
        // Check if ticketsData is not null or undefined
        if (ticketsData) {
          // Update setTickets based on the actual structure of ticketsData
          setTickets(ticketsData); // or setTickets(ticketsData.someProperty) or similar
        } else {
          console.error('Invalid or missing tickets data:', ticketsData);
          setError('Error fetching tickets. Please try again later.');
        }
      } catch (error) {
        console.error('Error fetching tickets:', error.message);
        setError('Error fetching tickets. Please try again later.');
      }
    };
  
    fetchData();
  }, []);
  

  console.log('Tickets:', tickets);

  return (
    <div>
      <h1 className='h1'>Your Recently   Raised Blood Donation Requests</h1>
      <div className="ticket-container">
        {error && <p>{error}</p>}
        {tickets && tickets.length > 0 ? (
          tickets.reverse().map((ticket, index) => (
            <div className="ticket" key={ticket.id}>
              <div className="ticket__header">{`Ticket ${index + 1}`}</div>
              <div className="ticket__body">
                <p>Ticket Id: {ticket.id}</p>
                <p>Blood Group: {ticket.bloodGroup}</p>
                <p>Full Name: {ticket.fullName.first} {ticket.fullName.last}</p>
                <p>Date of Birth: {ticket.dob}</p>
                <p>Gender: {ticket.gender}</p>
                <p>Email: {ticket.email}</p>
                <p>Phone: {ticket.phone}</p>
                <p>Address: {ticket.address.addrLine1}, {ticket.address.city}, {ticket.address.state} - {ticket.address.postal}</p>
                <p>Weight: {ticket.weight}</p>
                <p>Pulse: {ticket.pulse}</p>
                <p>HB: {ticket.hb}</p>
                <p>BP: {ticket.bp}</p>
                <p>Temperature: {ticket.temperature}</p>
                
              </div>
              <div className="ticket__footer">
                <div style={{color: 'red'}}>
                <span>Status: {ticket.status}</span>
                </div>
              
                <button>Approve</button>
                <button>Reject</button>
              </div>
            </div>
          ))
        ) : (
          <p>No tickets available</p>
        )}
      </div>
    </div>

  );
};

export default AdminDonateBloodRequest;