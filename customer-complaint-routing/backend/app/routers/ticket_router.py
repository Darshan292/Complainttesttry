from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.models.complaint import Complaint

from app.schemas.ticket_schema import StatusUpdate


router = APIRouter()


@router.get("/tickets")
def get_tickets(
    db: Session = Depends(get_db)
):

    tickets = db.query(
        Complaint
    ).all()

    return tickets


@router.put("/tickets/{ticket_id}/status")
def update_ticket_status(
    ticket_id: int,
    request: StatusUpdate,
    db: Session = Depends(get_db)
):
    print("=" * 50)
    print("UPDATE STATUS API HIT")
    print("TICKET:", ticket_id)
    print("NEW STATUS:", request.status)
    print("=" * 50)
    ticket = db.query(Complaint).filter(
        Complaint.id == ticket_id
    ).first()

    if not ticket:
        return {
            "message": "Ticket not found"
        }

    ticket.status = request.status

    db.commit()
    db.refresh(ticket)

    return {
        "ticket_id": ticket.id,
        "status": ticket.status
    }

@router.get("/tickets/customer/{customer_name}")
def get_customer_tickets(
    customer_name: str,
    db: Session = Depends(get_db)
):
    return db.query(Complaint).filter(
        Complaint.customer_name == customer_name
    ).all()


@router.get("/tickets/dashboard")
def dashboard(
    db: Session = Depends(get_db)
):
    tickets = db.query(Complaint).all()

    return {
        "total_tickets": len(tickets),

        "open_tickets":
        len([
            t for t in tickets
            if t.status == "OPEN"
        ]),

        "critical_tickets":
        len([
            t for t in tickets
            if t.priority_level == "Critical"
        ]),

        "resolved_tickets":
        len([
            t for t in tickets
            if t.status == "RESOLVED"
        ])
    }