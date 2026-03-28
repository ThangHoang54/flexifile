# Legacy conversion functions live in app/services/legacy until full migration.
from app.services.legacy import media_utils as legacy

from app.services.converters.legacy import LegacyModuleConverter


class MediaConverter(LegacyModuleConverter):
    def __init__(self) -> None:
        super().__init__(legacy)
