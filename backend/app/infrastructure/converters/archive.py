from app.infrastructure.legacy import archive_utils as legacy
from app.infrastructure.converters.legacy import LegacyModuleConverter


class ArchiveConverter(LegacyModuleConverter):
    def __init__(self) -> None:
        super().__init__(legacy)
