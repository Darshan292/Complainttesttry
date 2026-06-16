from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float
from sqlalchemy import Text
from sqlalchemy import Boolean
from sqlalchemy import DateTime

from datetime import datetime

from app.database.db import Base


class Complaint(Base):

    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)

    customer_name = Column(String)

    customer_tier = Column(String)

    complaint_text = Column(Text)

    category = Column(String)

    subcategory = Column(String)

    sentiment = Column(String)

    emotion = Column(String)

    business_impact = Column(String)

    customer_intent = Column(String)

    summary = Column(Text)

    confidence = Column(Float)

    priority_score = Column(Float)

    priority_level = Column(String)

    assigned_team = Column(String)

    queue = Column(String)

    escalation_required = Column(Boolean)

    sla_hours = Column(Integer)

    routing_reason = Column(Text)

    status = Column(String, default="OPEN")

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )