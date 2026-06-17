import { useEffect, useState } from "react";
import API from "../services/api";
import "./CustomerDashboard.css";

function CustomerDashboard() {

  const [complaint, setComplaint] =
    useState("");

  const [tickets, setTickets] =
    useState([]);

  const [selectedTicket, setSelectedTicket] =
    useState(null);

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  useEffect(() => {

    fetchTickets();

  }, []);

  const fetchTickets = async () => {

    try {

      const response =
        await API.get(
          `/tickets/customer/${user.name}`
        );

      setTickets(
        response.data
      );

    }
    catch(error){

      console.error(error);

    }

  };

  const submitComplaint = async () => {

    if(!complaint.trim()){

      alert(
        "Please enter complaint"
      );

      return;
    }

    try {

      const response =
        await API.post(
          "/analyze",
          {
            customer_name:
              user.name,

            customer_tier:
              "Gold",

            complaint_text:
              complaint
          }
        );

      alert(
        `Ticket Created #${response.data.ticket_id}`
      );

      setComplaint("");

      fetchTickets();

    }
    catch(error){

      console.error(error);

      alert(
        "Failed to create ticket"
      );

    }

  };

  return (

    <div className="customer-page">

    <div className="profile-card">

  <div className="profile-info">

    <div className="profile-header">

      <div>

        <h1>
          {user.name}
        </h1>

        <p>
          Customer Support Portal
        </p>

      </div>

      <span className="tier-badge">
        Gold Tier
      </span>

    </div>

  </div>

  <div className="stats-row">

    <div className="mini-stat">
      <span>
        {tickets.length}
      </span>
      <p>Total</p>
    </div>

    <div className="mini-stat open-stat">
      <span>
        {
          tickets.filter(
            t => t.status === "OPEN"
          ).length
        }
      </span>
      <p>Open</p>
    </div>

    <div className="mini-stat progress-stat">
      <span>
        {
          tickets.filter(
            t => t.status === "IN_PROGRESS"
          ).length
        }
      </span>
      <p>In Progress</p>
    </div>

    <div className="mini-stat closed-stat">
      <span>
        {
          tickets.filter(
            t => t.status === "CLOSED"
          ).length
        }
      </span>
      <p>Closed</p>
    </div>

  </div>

</div>

      <div className="create-ticket-card">

        <h2>
          Create Complaint
        </h2>

        <textarea
          placeholder="Describe your issue..."
          value={complaint}
          onChange={(e) =>
            setComplaint(
              e.target.value
            )
          }
        />

        <button
          onClick={submitComplaint}
        >
          Submit Complaint
        </button>

      </div>

      <div className="tickets-section">

        <h2>
          My Tickets
        </h2>

        <div className="ticket-grid">

          {tickets.map(ticket => (

            <div
              key={ticket.id}
              className="customer-ticket-card"
              onClick={() =>
                setSelectedTicket(ticket)
              }
            >

              <div className="ticket-top">

                <span>
                  Ticket #{ticket.id}
                </span>

                <span
                  className={`status ${
                    ticket.status === "OPEN"
                    ? "open"
                    : ticket.status === "IN_PROGRESS"
                    ? "progress"
                    : "closed"
                  }`}
                >
                  {ticket.status}
                </span>

              </div>

              <h3>
                {ticket.category}
              </h3>
              
              <p>
                <b>{ticket.subcategory}</b>
              </p>

              <p>
                Team:
                {" "}
                {ticket.assigned_team}
              </p>

              <p>
                Priority:
                {" "}
                {ticket.priority_level}
              </p>

            </div>

          ))}

        </div>

      </div>

      {selectedTicket && (

        <div className="ticket-modal">

          <div className="modal-content">

            <button
              className="close-btn"
              onClick={() =>
                setSelectedTicket(null)
              }
            >
              ✕
            </button>

            <h2>
              Ticket #{selectedTicket.id}
            </h2>

            <div className="detail-grid">

              <div>
                <strong>Status</strong>
                <p>
                  {selectedTicket.status}
                </p>
              </div>

              <div>
                <strong>Priority</strong>
                <p>
                  {selectedTicket.priority_level}
                </p>
              </div>

              <div>
                <strong>Category</strong>
                <p>
                  {selectedTicket.category}
                </p>
              </div>

              <div>
                <strong>Sub Category</strong>
                <p>
                  {selectedTicket.subcategory}
                </p>
              </div>

              <div>
                <strong>Assigned Team</strong>
                <p>
                  {selectedTicket.assigned_team}
                </p>
              </div>

              <div>
                <strong>Emotion</strong>
                <p>
                  {selectedTicket.emotion}
                </p>
              </div>

              <div>
                <strong>Sentiment</strong>
                <p>
                  {selectedTicket.sentiment}
                </p>
              </div>

            </div>

            <div className="summary-box">

              <h3>
                AI Summary
              </h3>

              <p>
                {selectedTicket.summary}
              </p>

            </div>

            <div className="summary-box">

              <h3>
                Original Complaint
              </h3>

              <p>
                {selectedTicket.complaint_text}
              </p>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}

export default CustomerDashboard;