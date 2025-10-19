import React, { useEffect, useState } from 'react';
import DonateBloodApi from '../../../../../services/DonateBloodApi';
import { getEmail } from '../../../../../services/AuthenticationApi';
import './DonateBloodInProgress.css';

const DonateBloodInProgress = () => {
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const donateBloodApi = new DonateBloodApi();

    const fetchData = async () => {
      try {
        const email = getEmail();
        const ticketsData = await donateBloodApi.getAllDonateBloodFormsOfUser(email);
        setTickets(ticketsData.tickets);
      } catch (error) {
        console.error('Error fetching tickets:', error.message); // Log the error message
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
                <span>Status: {ticket.status}</span>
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

export default DonateBloodInProgress;