from app.infrastructure.legacy import document_utils as legacy
from app.infrastructure.converters.legacy import LegacyModuleConverter


class DocumentConverter(LegacyModuleConverter):
    def __init__(self) -> None:
        super().__init__(legacy)
