from app.infrastructure.legacy import img_utils as legacy
from app.infrastructure.converters.legacy import LegacyModuleConverter


class ImageConverter(LegacyModuleConverter):
    def __init__(self) -> None:
        super().__init__(legacy)
