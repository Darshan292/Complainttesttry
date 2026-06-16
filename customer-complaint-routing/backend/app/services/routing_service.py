class RoutingService:

    TEAM_MAPPING = {

        "Fraud": {
            "team": "Fraud Investigation Team",
            "queue": "FRAUD-L1"
        },

        "Security": {
            "team": "Cyber Security Team",
            "queue": "SECURITY-L1"
        },

        "Technical": {
            "team": "Technical Support Team",
            "queue": "TECH-L1"
        },

        "Billing": {
            "team": "Finance Team",
            "queue": "BILLING-L1"
        },

        "Refund": {
            "team": "Refund Processing Team",
            "queue": "REFUND-L1"
        },

        "Service Outage": {
            "team": "Site Reliability Team",
            "queue": "SRE-L1"
        }
    }

    @classmethod
    def route(
        cls,
        category,
        priority_level
    ):

        routing = cls.TEAM_MAPPING.get(
            category,
            {
                "team": "General Support",
                "queue": "GENERAL-L1"
            }
        )

        escalation_required = (
            priority_level == "Critical"
        )

        return {
            "assigned_team": routing["team"],
            "queue": routing["queue"],
            "escalation_required": escalation_required
        }