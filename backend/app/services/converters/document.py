# Legacy conversion functions live in backend/services until full migration.
from services import document_utils as legacy

from app.services.converters.legacy import LegacyModuleConverter


class DocumentConverter(LegacyModuleConverter):
    def __init__(self) -> None:
        super().__init__(legacy)
