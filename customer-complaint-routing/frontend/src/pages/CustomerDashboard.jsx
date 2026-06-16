import { useState } from "react";
import API from "../services/api";

function CustomerDashboard() {

  const [complaint, setComplaint] =
    useState("");

  const submitComplaint =
    async () => {

      try {

        const user =
          JSON.parse(
            localStorage.getItem("user")
          );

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
          `Ticket Created: ${response.data.ticket_id}`
        );

      } catch (error) {

        console.error(error);

      }

    };

  return (
    <>
      <h1>Customer Dashboard</h1>

      <textarea
        value={complaint}
        onChange={(e)=>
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
    </>
  );
}

export default CustomerDashboard;