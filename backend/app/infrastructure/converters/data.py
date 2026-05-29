from app.infrastructure.legacy import data_utils as legacy
from app.infrastructure.converters.legacy import LegacyModuleConverter


class DataConverter(LegacyModuleConverter):
    def __init__(self) -> None:
        super().__init__(legacy)
