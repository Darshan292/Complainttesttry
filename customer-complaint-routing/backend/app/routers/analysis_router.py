from fastapi import APIRouter

from app.schemas.complaint_schema import ComplaintRequest

from sqlalchemy.orm import Session

from fastapi import Depends

from app.database.dependencies import get_db

from app.services.ticket_service import TicketService

from app.services.analysis_service import AnalysisService


router = APIRouter()


@router.post("/analyze")
def analyze(
    request: ComplaintRequest,
    db: Session = Depends(get_db)
):

    result = AnalysisService.analyze(
        request.complaint_text,
        request.customer_tier
    )

    ticket = TicketService.create_ticket(
        db,
        request,
        result
    )

    return {
        "ticket_id": ticket.id,
        "analysis": result
    }