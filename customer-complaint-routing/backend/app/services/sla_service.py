class SLAService:

    PRIORITY_SLA = {
        "Critical": 4,
        "High": 6,
        "Medium": 12,
        "Low": 48
    }

    @classmethod
    def calculate_sla(
        cls,
        priority_level,
        customer_tier
    ):

        sla = cls.PRIORITY_SLA.get(
            priority_level,
            48
        )

        if customer_tier == "Platinum":
            sla = max(2, sla - 2)

        elif customer_tier == "Gold":
            sla = max(4, sla - 1)

        return sla