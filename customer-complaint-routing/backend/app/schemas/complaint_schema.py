from pydantic import BaseModel


class ComplaintRequest(BaseModel):
    customer_name: str

    customer_tier: str

    complaint_text: str


class ComplaintResponse(BaseModel):
    category: str

    sentiment: str

    emotion: str

    priority_score: float

    priority_level: str

    assigned_team: str

    confidence: float

    sla_hours: int