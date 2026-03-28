# Legacy conversion functions live in app/services/legacy until full migration.
from app.services.legacy import archive_utils as legacy

from app.services.converters.legacy import LegacyModuleConverter


class ArchiveConverter(LegacyModuleConverter):
    def __init__(self) -> None:
        super().__init__(legacy)
