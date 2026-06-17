from app.models.complaint import Complaint


class TicketService:

    @staticmethod
    def create_ticket(
        db,
        request,
        analysis
    ):  

        print("=" * 50)
        print("CREATE TICKET INPUT")
        print(request)
        print("=" * 50)

        ticket = Complaint(

            customer_name=request.customer_name,

            customer_tier=request.customer_tier,

            complaint_text=request.complaint_text,

            category=analysis.category,

            subcategory=analysis.subcategory,

            sentiment=analysis.sentiment,

            emotion=analysis.emotion,

            business_impact=analysis.business_impact,

            customer_intent=analysis.customer_intent,

            summary=analysis.summary,

            confidence=analysis.confidence,

            priority_score=analysis.priority_score,

            priority_level=analysis.priority_level,

            assigned_team=analysis.assigned_team,

            queue=analysis.queue,

            escalation_required=analysis.escalation_required,

            sla_hours=analysis.sla_hours,

            routing_reason=analysis.routing_reason
        )

        db.add(ticket)

        db.commit()

        db.refresh(ticket)

        return ticket