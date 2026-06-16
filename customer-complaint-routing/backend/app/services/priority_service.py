class PriorityService:

    CATEGORY_WEIGHTS = {
        "Fraud": 30,
        "Security": 30,
        "Data Privacy": 30,
        "Service Outage": 25,
        "Technical": 15,
        "Billing": 10,
        "Refund": 10,
        "Customer Service": 5,
        "Other": 5
    }

    TIER_WEIGHTS = {
        "Platinum": 25,
        "Gold": 20,
        "Silver": 10,
        "Standard": 5
    }

    SENTIMENT_WEIGHTS = {
        "Negative": 15,
        "Neutral": 5,
        "Positive": 0
    }

    IMPACT_WEIGHTS = {
        "High": 25,
        "Medium": 15,
        "Low": 5,
        "Financial Loss": 25,
        "Security Risk": 25
    }

    @classmethod
    def calculate_priority(
        cls,
        category,
        customer_tier,
        sentiment,
        business_impact
    ):

        score = 0

        score += cls.CATEGORY_WEIGHTS.get(
            category,
            5
        )

        score += cls.TIER_WEIGHTS.get(
            customer_tier,
            5
        )

        score += cls.SENTIMENT_WEIGHTS.get(
            sentiment,
            5
        )

        score += cls.IMPACT_WEIGHTS.get(
            business_impact,
            5
        )

        score = min(score, 100)

        if score >= 80:
            level = "Critical"

        elif score >= 60:
            level = "High"

        elif score >= 40:
            level = "Medium"

        else:
            level = "Low"

        return {
            "priority_score": score,
            "priority_level": level
        }