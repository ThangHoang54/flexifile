# Legacy conversion functions live in backend/services until full migration.
from services import archive_utils as legacy

from app.services.converters.legacy import LegacyModuleConverter


class ArchiveConverter(LegacyModuleConverter):
    def __init__(self) -> None:
        super().__init__(legacy)
