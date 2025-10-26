from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.data_utils import convert_csv_to_json, convert_csv_to_xlsx, convert_csv_to_yaml, convert_csv_to_parquet, convert_csv_to_tsv, convert_json_to_csv, convert_json_to_yaml, convert_json_to_ndjson, convert_yaml_to_json, convert_yml_to_json, convert_xlsx_to_csv, convert_xlsx_to_json, convert_xlsx_to_parquet, convert_parquet_to_csv, convert_parquet_to_feather, convert_parquet_to_json, convert_xml_to_csv, convert_xml_to_json, convert_ndjson_to_csv, convert_ndjson_to_json, convert_tsv_to_csv, convert_tsv_to_json, convert_feather_to_csv, convert_feather_to_parquet

router_data = APIRouter()

# ============ CSV =============== #
@router_data.post("/csv-to-json")
async def csv_to_json(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_csv_to_json(input_file, background_tasks)

@router_data.post("/csv-to-xlsx")
async def csv_to_xlsx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_csv_to_xlsx(input_file, background_tasks)

@router_data.post("/csv-to-yaml")
async def csv_to_yaml(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_csv_to_yaml(input_file, background_tasks)

@router_data.post("/csv-to-parquet")
async def csv_to_parquet(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_csv_to_parquet(input_file, background_tasks)

@router_data.post("/csv-to-tsv")
async def csv_to_tsv(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_csv_to_tsv(input_file, background_tasks)

# ============ JSON =============== #
@router_data.post("/json-to-csv")
async def json_to_csv(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_json_to_csv(input_file, background_tasks)

@router_data.post("/json-to-yaml")
async def json_to_yaml(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_json_to_yaml(input_file, background_tasks)

@router_data.post("/json-to-ndjson")
async def json_to_ndjson(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_json_to_ndjson(input_file, background_tasks)

# ============ YAML =============== #
@router_data.post("/yaml-to-json")
async def yaml_to_json(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_yaml_to_json(input_file, background_tasks)

# ============ YML =============== #
@router_data.post("/yml-to-json")
async def yml_to_json(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_yml_to_json(input_file, background_tasks)

# ============ XLSX =============== #
@router_data.post("/xlsx-to-csv")
async def xlsx_to_csv(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_xlsx_to_csv(input_file, background_tasks)

@router_data.post("/xlsx-to-json")
async def xlsx_to_json(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_xlsx_to_json(input_file, background_tasks)

@router_data.post("/xlsx-to-parquet")
async def xlsx_to_parquet(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_xlsx_to_parquet(input_file, background_tasks)

# ============ PARQUET =============== #
@router_data.post("/parquet-to-csv")
async def parquet_to_csv(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_parquet_to_csv(input_file, background_tasks)

@router_data.post("/parquet-to-feather")
async def parquet_to_feather(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_parquet_to_feather(input_file, background_tasks)

@router_data.post("/parquet-to-json")
async def parquet_to_json(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_parquet_to_json(input_file, background_tasks)

# ============ XML =============== #
@router_data.post("/xml-to-csv")
async def xml_to_csv(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_xml_to_csv(input_file, background_tasks)

@router_data.post("/xml-to-json")
async def xml_to_json(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_xml_to_json(input_file, background_tasks)

# ============ NDJSON =============== #
@router_data.post("/ndjson-to-json")
async def ndjson_to_json(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_ndjson_to_json(input_file, background_tasks)

@router_data.post("/ndjson-to-csv")
async def ndjson_to_csv(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_ndjson_to_csv(input_file, background_tasks)

# ============ TSV =============== #
@router_data.post("/tsv-to-json")
async def tsv_to_json(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tsv_to_json(input_file, background_tasks)

@router_data.post("/tsv-to-csv")
async def tsv_to_csv(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tsv_to_csv(input_file, background_tasks)

# ============ FEATHER =============== #
@router_data.post("/feather-to-csv")
async def feather_to_csv(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_feather_to_csv(input_file, background_tasks)

@router_data.post("/feather-to-parquet")
async def feather_to_parquet(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_feather_to_parquet(input_file, background_tasks)