from app.services.groq_service import GroqService
from app.services.parser_service import ParserService
from app.services.priority_service import PriorityService
from app.services.sla_service import SLAService
from app.services.classification_service import ClassificationService
from datetime import datetime, timedelta
from app.services.routing_service import RoutingService


class AnalysisService:

    @staticmethod
    def analyze(
     text: str,
     customer_tier: str
    ):

      raw = GroqService.analyze_complaint(text)

      parsed = ParserService.parse(raw)

      final_category = (
          ClassificationService
          .get_final_category(
              text,
              parsed.category
          )
      )

      parsed.category = final_category
      priority = PriorityService.calculate_priority(
        category=parsed.category,
        customer_tier=customer_tier,
        sentiment=parsed.sentiment,
        business_impact=parsed.business_impact
      )

      parsed.priority_score = priority["priority_score"]

      parsed.priority_level = priority["priority_level"]

      sla_hours = SLAService.calculate_sla(
        priority["priority_level"],
        customer_tier
      )

      parsed.sla_hours = sla_hours
       

      parsed.sla_deadline = (
         datetime.utcnow()
         + timedelta(hours=sla_hours)
        )
      
      routing = RoutingService.route(
          parsed.category,
         parsed.priority_level
      )

      parsed.assigned_team = routing[
         "assigned_team"
      ]

      parsed.queue = routing[
         "queue"
      ]

      parsed.escalation_required = routing[
         "escalation_required"
      ]

      print("=" * 50)
      print("ANALYSIS RESULT")
      print(raw)
      print(parsed)
      print("=" * 50)

      return parsed