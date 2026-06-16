import StatCard from "../components/StatCard";
import "../components/StatCard.css";
import "./AdminDashboard.css";
import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {

  const [tickets, setTickets] = useState([]);

  useEffect(() => {

    fetchTickets();

    }, []);

  const fetchTickets = async () => {

  try {

    const response =
      await API.get("/tickets");

    setTickets(response.data);

  } catch (error) {

    console.error(error);

  }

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

 const escalatedTickets =
 tickets.filter(
 t => t.escalation_required
 ).length;


  return (

    <div className="admin-page">

      <h1>
        Complaint Routing Dashboard
      </h1>

      <div className="cards">

        <StatCard
        title="Total Tickets"
        value={totalTickets}
        />

        <StatCard
        title="Critical"
        value={criticalTickets}
        />

        <StatCard
        title="Open"
        value={openTickets}
        />

        <StatCard
        title="Escalated"
        value={escalatedTickets}
        />

      </div>

      <div className="table-box">

        <table>

          <thead>

          <tr>
            <th>ID</th>
            <th>Category</th>
            <th>Priority</th>
            <th>Team</th>
          </tr>

          </thead>

          <tbody>

            {tickets.map(ticket => (

            <tr key={ticket.id}>

            <td>{ticket.id}</td>

            <td>{ticket.category}</td>

            <td>{ticket.priority_level}</td>

            <td>{ticket.assigned_team}</td>

            </tr>

            ))}

            </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminDashboard;