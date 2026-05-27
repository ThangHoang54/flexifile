import uuid
from fastapi import UploadFile

from app.infrastructure.storage import file_store
from app.infrastructure.converters import converter_adapter
from app.business import stats
from app.core.exceptions import ConversionError, UnsupportedFormatError

class ConversionManager:
    """
    Orchestrates the conversion lifecycle and business rules.
    Acts as the strict boundary between the Presentation and Infrastructure tiers.
    """

    @staticmethod
    def get_supported_formats(category: str) -> dict[str, list[str]]:
        """
        Business Rule: Retrieve the supported conversion pairs for a category.
        Delegates to the Infrastructure adapter so the API doesn't have to.
        """
        return converter_adapter.get_supported_targets(category)

    @staticmethod
    async def process_file(file: UploadFile, target_format: str, category: str) -> dict:
        job_id = str(uuid.uuid4())
        
        try:
            # Delegate saving
            source_path = await file_store.save_upload(job_id=job_id, file=file)
            
            # 2. Delegate conversion
            output_path = await converter_adapter.convert(
                job_id=job_id,
                input_path=source_path,
                target_format=target_format,
                category=category
            )
            
            # Update metrics
            await stats.increment_success(category)
            
            # Return API shape
            return {
                "job_id": job_id,
                "status": "completed",
                "download_url": f"/api/v1/download/{job_id}"
            }
            
        except UnsupportedFormatError as e:
            raise e
            
        except Exception as e:
            await stats.increment_failure(category)
            raise ConversionError(f"Failed to process {category}: {str(e)}")