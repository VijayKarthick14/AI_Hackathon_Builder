from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database.base import Base


class Analysis(Base):
    __tablename__ = "analysis"

    id = Column(Integer, primary_key=True, index=True)

    hackathon_id = Column(
        Integer,
        ForeignKey("hackathons.id"),
        nullable=True
    )

    agent_name = Column(String(100), nullable=False)

    prompt = Column(Text, nullable=False)

    output = Column(Text, nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    hackathon = relationship("Hackathon")