from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
from support import cleanup_file

router = APIRouter()

# ============ CSV =============== #
@router.post("/csv-to-json")
async def convert_csv_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/csv-to-xlsx")
async def convert_csv_to_xlsx(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/csv-to-yaml")
async def convert_csv_to_yaml(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/csv-to-parquet")
async def convert_csv_to_parquet(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/csv-to-tsv")
async def convert_csv_to_tsv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

# ============ JSON =============== #
@router.post("/json-to-csv")
async def convert_json_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/json-to-yaml")
async def convert_json_to_yaml(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/json-to-ndjson")
async def convert_json_to_ndjson(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

# ============ YAML =============== #
@router.post("/yaml-to-json")
async def convert_yaml_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

# ============ YML =============== #
@router.post("/yml-to-json")
async def convert_yml_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

# ============ XLSX =============== #
@router.post("/xlsx-to-csv")
async def convert_xlsx_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/xlsx-to-json")
async def convert_xlsx_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/xlsx-to-parquet")
async def convert_xlsx_to_parquet(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

# ============ PARQUET =============== #
@router.post("/parquet-to-csv")
async def convert_parquet_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/parquet-to-feather")
async def convert_parquet_to_feather(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/parquet-to-json")
async def convert_parquet_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

# ============ XML =============== #
@router.post("/xml-to-csv")
async def convert_xml_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/xml-to-json")
async def convert_xml_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

# ============ NDJSON =============== #
@router.post("/ndjson-to-json")
async def convert_ndjson_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/ndjson-to-csv")
async def convert_ndjson_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

# ============ TSV =============== #
@router.post("/tsv-to-json")
async def convert_tsv_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/tsv-to-csv")
async def convert_tsv_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

# ============ FEATHER =============== #
@router.post("/feather-to-csv")
async def convert_feather_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass

@router.post("/feather-to-parquet")
async def convert_feather_to_parquet(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    pass
