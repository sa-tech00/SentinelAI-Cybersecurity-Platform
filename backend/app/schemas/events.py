from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field

class EventCreate(BaseModel):
    event_type: str = Field(min_length=2, max_length=80)
    source_ip: str | None = Field(default=None, max_length=45)
    severity: str = Field(default="low", pattern="^(low|medium|high|critical)$")
    description: str = Field(min_length=3, max_length=2000)
    is_demo: bool = False

class EventRead(BaseModel):
    id: int
    event_type: str
    source_ip: str | None
    severity: str
    description: str
    is_demo: bool
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

class AlertRead(BaseModel):
    id: int
    event_id: int | None
    title: str
    severity: str
    explanation: str
    status: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)
