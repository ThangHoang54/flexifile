from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.data_utils import convert_csv_to_json, convert_csv_to_xlsx, convert_csv_to_yaml, convert_csv_to_parquet, convert_csv_to_tsv, convert_json_to_csv, convert_json_to_yaml, convert_json_to_ndjson, convert_yaml_to_json, convert_yml_to_json, convert_xlsx_to_csv, convert_xlsx_to_json, convert_xlsx_to_parquet, convert_parquet_to_csv, convert_parquet_to_feather, convert_parquet_to_json, convert_xml_to_csv, convert_xml_to_json, convert_ndjson_to_csv, convert_ndjson_to_json, convert_tsv_to_csv, convert_tsv_to_json, convert_feather_to_csv, convert_feather_to_parquet
from core.stats import increment_conversion

router_data = APIRouter()

# ============ CSV =============== #
@router_data.post("/csv-to-json") # checked
async def csv_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_csv_to_json(background_tasks, input_file)

@router_data.post("/csv-to-xlsx") # checked
async def csv_to_xlsx(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_csv_to_xlsx(background_tasks, input_file)

@router_data.post("/csv-to-yaml") # checked
async def csv_to_yaml(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_csv_to_yaml(background_tasks, input_file)

@router_data.post("/csv-to-parquet") # checked
async def csv_to_parquet(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_csv_to_parquet(background_tasks, input_file)

@router_data.post("/csv-to-tsv") # checked
async def csv_to_tsv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_csv_to_tsv(background_tasks, input_file)

# ============ JSON =============== #
@router_data.post("/json-to-csv") # checked
async def json_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_json_to_csv(background_tasks, input_file)

@router_data.post("/json-to-yaml") # checked
async def json_to_yaml(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_json_to_yaml(background_tasks, input_file)

@router_data.post("/json-to-ndjson") # checked
async def json_to_ndjson(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_json_to_ndjson(background_tasks, input_file)

# ============ YAML =============== #
@router_data.post("/yaml-to-json") # checked
async def yaml_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_yaml_to_json(background_tasks, input_file)

# ============ YML =============== #
@router_data.post("/yml-to-json") # checked
async def yml_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_yml_to_json(background_tasks, input_file)

# ============ XLSX =============== #
@router_data.post("/xlsx-to-csv") # checked
async def xlsx_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_xlsx_to_csv(background_tasks, input_file)

@router_data.post("/xlsx-to-json") # checked
async def xlsx_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_xlsx_to_json(background_tasks, input_file)

@router_data.post("/xlsx-to-parquet") # checked
async def xlsx_to_parquet(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_xlsx_to_parquet(background_tasks, input_file)

# ============ PARQUET =============== #
@router_data.post("/parquet-to-csv") # checked
async def parquet_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_parquet_to_csv(background_tasks, input_file)

@router_data.post("/parquet-to-feather") # checked
async def parquet_to_feather(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_parquet_to_feather(background_tasks, input_file)

@router_data.post("/parquet-to-json") # checked
async def parquet_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_parquet_to_json(background_tasks, input_file)

# ============ XML =============== #
@router_data.post("/xml-to-csv") # checked
async def xml_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_xml_to_csv(background_tasks, input_file)

@router_data.post("/xml-to-json") # checked
async def xml_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_xml_to_json(background_tasks, input_file)

# ============ NDJSON =============== #
@router_data.post("/ndjson-to-json") # checked
async def ndjson_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_ndjson_to_json(background_tasks, input_file)

@router_data.post("/ndjson-to-csv") # checked
async def ndjson_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_ndjson_to_csv(background_tasks, input_file)

# ============ TSV =============== #
@router_data.post("/tsv-to-json") # checked
async def tsv_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tsv_to_json(background_tasks, input_file)

@router_data.post("/tsv-to-csv") # checked
async def tsv_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_tsv_to_csv(background_tasks, input_file)

# ============ FEATHER =============== #
@router_data.post("/feather-to-csv") # checked
async def feather_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_feather_to_csv(background_tasks, input_file)

@router_data.post("/feather-to-parquet") # checked
async def feather_to_parquet(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_feather_to_parquet(background_tasks, input_file)