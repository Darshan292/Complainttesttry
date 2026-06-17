import { useEffect, useState } from "react";
import API from "../services/api";

import "./AdminDashboard.css";

import {
DragDropContext,
Droppable,
Draggable
} from "@hello-pangea/dnd";

function AdminDashboard() {

const [tickets, setTickets] = useState([]);

const [selectedTicket, setSelectedTicket] =
useState(null);

useEffect(() => {
fetchTickets();
}, []);

const fetchTickets = async () => {

try {

  const response =
    await API.get("/tickets");

  setTickets(response.data);

}
catch(error){

  console.error(error);

}


};

const updateTicketStatus = async (
  ticketId,
  newStatus
) => {

  try {

    const response =
      await API.put(
        `/tickets/${ticketId}/status`,
        {
          status: newStatus
        }
      );

    console.log(response.data);

    await fetchTickets();

  }
  catch(error){

    console.error(error);

    alert(
      JSON.stringify(
        error.response?.data
      )
    );

  }

};

 
const onDragEnd = async (result) => {

  console.log(result);

  if(!result.destination){
    return;
  }

  const ticketId =
    parseInt(result.draggableId);

  const newStatus =
    result.destination.droppableId;

  alert(
    `Moving Ticket ${ticketId} to ${newStatus}`
  );

  await updateTicketStatus(
    ticketId,
    newStatus
  );

};
const totalTickets = tickets.length;

const criticalTickets =
tickets.filter(
t => t.priority_level === "Critical"
).length;

const openTickets =
tickets.filter(
t => t.status === "OPEN"
).length;

const closedTickets =
tickets.filter(
t => t.status === "CLOSED"
).length;

const openColumn =
tickets.filter(
t => t.status === "OPEN"
);

const progressColumn =
tickets.filter(
t => t.status === "IN_PROGRESS"
);

const closedColumn =
tickets.filter(
t => t.status === "CLOSED"
);

return (


<div className="admin-page">

  <h1>
    Complaint Routing Dashboard
  </h1>

  <div className="cards">

    <div className="dashboard-stats">

  <div className="metric-card total">
    <h3>Total Tickets</h3>
    <span>{totalTickets}</span>
  </div>

  <div className="metric-card critical">
    <h3>Critical</h3>
    <span>{criticalTickets}</span>
  </div>

  <div className="metric-card open">
    <h3>Open</h3>
    <span>{openTickets}</span>
  </div>

  <div className="metric-card closed">
    <h3>Closed</h3>
    <span>{closedTickets}</span>
  </div>

</div>

  </div>

  <DragDropContext
    onDragEnd={onDragEnd}
  >

    <div className="kanban-board">

      <Droppable
        droppableId="OPEN"
      >
        {(provided) => (

          <div
            className="column"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >

            <h2>
              Open
            </h2>

            {openColumn.map(
              (ticket,index) => (

              <Draggable
                key={ticket.id}
                draggableId={
                  ticket.id.toString()
                }
                index={index}
              >

                {(provided) => (

                  <div
  className={`ticket-card ${
    ticket.status === "OPEN"
      ? "open-card"
      : ticket.status === "IN_PROGRESS"
      ? "progress-card"
      : "closed-card"
  }`}
  ref={provided.innerRef}
  {...provided.draggableProps}
  {...provided.dragHandleProps}
  onClick={() => setSelectedTicket(ticket)}
  style={{
    ...provided.draggableProps.style,
    zIndex: 9999
  }}
>

  <div className="card-header">

    <span className="ticket-number">
      #{ticket.id}
    </span>

    <span className={`status-badge ${
      ticket.status === "OPEN"
        ? "badge-open"
        : ticket.status === "IN_PROGRESS"
        ? "badge-progress"
        : "badge-closed"
    }`}>
      {ticket.status}
    </span>

  </div>

  <h3>
    {ticket.category}
  </h3>

  <p className="subtitle">
    {ticket.subcategory}
  </p>

  <div className="ticket-details">

    <p>
      👤 {ticket.customer_name}
    </p>

    <p>
      🏢 {ticket.assigned_team}
    </p>

    <p>
      ⏱ {ticket.sla_hours} hrs
    </p>

    <p>
      ⚡ {ticket.priority_level}
    </p>

  </div>

</div>)}

              </Draggable>

            ))}

            {provided.placeholder}

          </div>

        )}
      </Droppable>

      <Droppable
        droppableId="IN_PROGRESS"
      >
        {(provided) => (

          <div
            className="column"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >

            <h2>
              In Progress
            </h2>

            {progressColumn.map(
              (ticket,index) => (

              <Draggable
                key={ticket.id}
                draggableId={
                  ticket.id.toString()
                }
                index={index}
              >

                {(provided) => (

                  <div
  className={`ticket-card ${
    ticket.status === "OPEN"
      ? "open-card"
      : ticket.status === "IN_PROGRESS"
      ? "progress-card"
      : "closed-card"
  }`}
  ref={provided.innerRef}
  {...provided.draggableProps}
  {...provided.dragHandleProps}
  onClick={() => setSelectedTicket(ticket)}
  style={{
    ...provided.draggableProps.style,
    zIndex: 9999
  }}
>

  <div className="card-header">

    <span className="ticket-number">
      #{ticket.id}
    </span>

    <span className={`status-badge ${
      ticket.status === "OPEN"
        ? "badge-open"
        : ticket.status === "IN_PROGRESS"
        ? "badge-progress"
        : "badge-closed"
    }`}>
      {ticket.status}
    </span>

  </div>

  <h3>
    {ticket.category}
  </h3>

  <p className="subtitle">
    {ticket.subcategory}
  </p>

  <div className="ticket-details">

    <p>
      👤 {ticket.customer_name}
    </p>

    <p>
      🏢 {ticket.assigned_team}
    </p>

    <p>
      ⏱ {ticket.sla_hours} hrs
    </p>

    <p>
      ⚡ {ticket.priority_level}
    </p>

  </div>

</div>

                )}

              </Draggable>

            ))}

            {provided.placeholder}

          </div>

        )}
      </Droppable>

      <Droppable droppableId="CLOSED">
  {(provided) => (

    <div
      className="column"
      ref={provided.innerRef}
      {...provided.droppableProps}
    >

      <h2>Closed</h2>

      {closedColumn.map(
        (ticket,index) => (

          <Draggable
            key={ticket.id}
            draggableId={ticket.id.toString()}
            index={index}
          >

            {(provided) => (

              <div
                className={`ticket-card ${
                  ticket.status === "OPEN"
                    ? "open-card"
                    : ticket.status === "IN_PROGRESS"
                    ? "progress-card"
                    : "closed-card"
                }`}
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
                onClick={() => setSelectedTicket(ticket)}
                style={{
                  ...provided.draggableProps.style,
                  zIndex: 9999
                }}
              >

                <div className="card-header">

                  <span className="ticket-number">
                    #{ticket.id}
                  </span>

                  <span className="status-badge badge-closed">
                    {ticket.status}
                  </span>

                </div>

                <h3>{ticket.category}</h3>

                <p className="subtitle">
                  {ticket.subcategory}
                </p>

                <div className="ticket-details">

                  <p>
                    👤 {ticket.customer_name}
                  </p>

                  <p>
                    🏢 {ticket.assigned_team}
                  </p>

                  <p>
                    ⏱ {ticket.sla_hours} hrs
                  </p>

                  <p>
                    ⚡ {ticket.priority_level}
                  </p>

                </div>

              </div>

            )}

          </Draggable>

        )
      )}

      {provided.placeholder}

    </div>

  )}
</Droppable>

    </div>

  </DragDropContext>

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

    <div className="detail-box">
      <h4>Customer</h4>
      <p>{selectedTicket.customer_name}</p>
    </div>

    <div className="detail-box">
      <h4>Status</h4>
      <p>{selectedTicket.status}</p>
    </div>

    <div className="detail-box">
      <h4>Category</h4>
      <p>{selectedTicket.category}</p>
    </div>

    <div className="detail-box">
      <h4>Sub Category</h4>
      <p>{selectedTicket.subcategory}</p>
    </div>

    <div className="detail-box">
      <h4>Priority</h4>
      <p>{selectedTicket.priority_level}</p>
    </div>

    <div className="detail-box">
      <h4>Assigned Team</h4>
      <p>{selectedTicket.assigned_team}</p>
    </div>

    <div className="detail-box">
      <h4>Emotion</h4>
      <p>{selectedTicket.emotion}</p>
    </div>

    <div className="detail-box">
      <h4>Sentiment</h4>
      <p>{selectedTicket.sentiment}</p>
    </div>

  </div>

  <div className="summary-box">

    <h3>
      AI Generated Summary
    </h3>

    <p>
      {selectedTicket.summary}
    </p>

  </div>

  <div className="complaint-box">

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

export default AdminDashboard;

