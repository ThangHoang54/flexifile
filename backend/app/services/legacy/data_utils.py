from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
from app.services.legacy import cleanup_file, save_upload_to_temp, generate_temp_output_path, handle_conversion
import pandas as pd
import yaml
import json
import os
import shutil
import tempfile
import uuid

router = APIRouter()

# ============ CSV =============== #
@router.post("/csv-to-json") # checked 
async def convert_csv_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_csv(input_path, encoding='latin1')
        # orient='records' creates a JSON array of objects, which is most common
        df.to_json(output_path, orient='records', indent=2)
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.json", "application/json",
        convert
    )
 
@router.post("/csv-to-xlsx") # checked
async def convert_csv_to_xlsx(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_csv(input_path, encoding='latin1')
        # engine='openpyxl' is required for .xlsx
        df.to_excel(output_path, index=False, engine='openpyxl')
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        convert
    )

@router.post("/csv-to-yaml") # checked
async def convert_csv_to_yaml(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_csv(input_path, encoding='latin1')
        # Convert DataFrame to a list of dictionaries
        data_list = df.to_dict(orient='records')
        with open(output_path, 'w', encoding='utf-8') as f:
            yaml.dump(data_list, f, allow_unicode=True, default_flow_style=False)
            
    return await handle_conversion(
        background_tasks, input_file,
        "converted.yaml", "application/x-yaml",
        convert
    )

@router.post("/csv-to-parquet") # checked
async def convert_csv_to_parquet(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_csv(input_path, encoding='latin1')
        # engine='pyarrow' is the modern standard
        df.to_parquet(output_path, index=False, engine='pyarrow')
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.parquet", "application/vnd.apache.parquet",
        convert
    )

@router.post("/csv-to-tsv") # checked
async def convert_csv_to_tsv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_csv(input_path, encoding='latin1')
        # TSV is just CSV with a tab separator
        df.to_csv(output_path, sep='\t', index=False)
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.tsv", "text/tab-separated-values",
        convert
    )

# ============ JSON =============== #
@router.post("/json-to-csv") # checked
async def convert_json_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        # pd.read_json automatically handles arrays of objects
        df = pd.read_json(input_path, orient='records')
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.csv", "text/csv",
        convert
    )

@router.post("/json-to-yaml") # checked
async def convert_json_to_yaml(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        # This is a simple format-shift, no pandas needed
        with open(input_path, 'r', encoding='utf-8') as f_in:
            data = json.load(f_in)
        with open(output_path, 'w', encoding='utf-8') as f_out:
            yaml.dump(data, f_out, allow_unicode=True, default_flow_style=False)
            
    return await handle_conversion(
        background_tasks, input_file,
        "converted.yaml", "application/x-yaml",
        convert
    )

@router.post("/json-to-ndjson") # checked
async def convert_json_to_ndjson(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        # Assumes input is a JSON array of objects
        df = pd.read_json(input_path, orient='records')
        # lines=True creates Newline Delimited JSON
        df.to_json(output_path, orient='records', lines=True)
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.ndjson", "application/x-ndjson",
        convert
    )

# ============ YAML =============== #
@router.post("/yaml-to-json") # checked
async def convert_yaml_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        # Simple format-shift, no pandas needed
        with open(input_path, 'r', encoding='utf-8') as f_in:
            data = yaml.safe_load(f_in)
        with open(output_path, 'w', encoding='utf-8') as f_out:
            json.dump(data, f_out, indent=2)
            
    return await handle_conversion(
        background_tasks, input_file,
        "converted.json", "application/json",
        convert
    )

# ============ YML =============== #
@router.post("/yml-to-json") # checked
async def convert_yml_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    return await convert_yaml_to_json(background_tasks, input_file)

# ============ XLSX =============== #
@router.post("/xlsx-to-csv") # checked
async def convert_xlsx_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        # engine='openpyxl' is needed to read .xlsx
        # This reads the *first sheet* by default
        df = pd.read_excel(input_path, engine='openpyxl')
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.csv", "text/csv",
        convert
    )

@router.post("/xlsx-to-json") # checked
async def convert_xlsx_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_excel(input_path, engine='openpyxl')
        df.to_json(output_path, orient='records', indent=2)
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.json", "application/json",
        convert
    )

@router.post("/xlsx-to-parquet") # checked
async def convert_xlsx_to_parquet(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_excel(input_path, engine='openpyxl')
        df.to_parquet(output_path, index=False, engine='pyarrow')
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.parquet", "application/vnd.apache.parquet",
        convert
    )

# ============ PARQUET =============== #
@router.post("/parquet-to-csv") # checked
async def convert_parquet_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_parquet(input_path, engine='pyarrow')
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.csv", "text/csv",
        convert
    )

@router.post("/parquet-to-feather") # checked
async def convert_parquet_to_feather(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_parquet(input_path, engine='pyarrow')
        # Feather is a fast, simple binary format
        df.to_feather(output_path)
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.feather", "application/octet-stream",
        convert
    )

@router.post("/parquet-to-json") # checked
async def convert_parquet_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_parquet(input_path, engine='pyarrow')
        df.to_json(output_path, orient='records', indent=2)
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.json", "application/json",
        convert
    )

# ============ XML =============== #
@router.post("/xml-to-csv") # checked
async def convert_xml_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        # Note: pd.read_xml is basic. It expects a simple tabular structure.
        # Complex, nested XML may fail or require an XPath.
        df = pd.read_xml(input_path)
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.csv", "text/csv",
        convert
    )

@router.post("/xml-to-json") # checked
async def convert_xml_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_xml(input_path)
        df.to_json(output_path, orient='records', indent=2)
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.json", "application/json",
        convert
    )

# ============ NDJSON =============== #
@router.post("/ndjson-to-json") # checked
async def convert_ndjson_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        # lines=True tells pandas to read Newline Delimited JSON
        df = pd.read_json(input_path, lines=True)
        # orient='records' writes a standard JSON array
        df.to_json(output_path, orient='records', indent=2)
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.json", "application/json",
        convert
    )

@router.post("/ndjson-to-csv") # checked
async def convert_ndjson_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_json(input_path, lines=True)
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.csv", "text/csv",
        convert
    )

# ============ TSV =============== #
@router.post("/tsv-to-json") # checked
async def convert_tsv_to_json(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        # TSV is just CSV with a tab separator
        df = pd.read_csv(input_path, sep='\t')
        df.to_json(output_path, orient='records', indent=2)
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.json", "application/json",
        convert
    )

@router.post("/tsv-to-csv") # checked
async def convert_tsv_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_csv(input_path, sep='\t')
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.csv", "text/csv",
        convert
    )

# ============ FEATHER =============== #
@router.post("/feather-to-csv") # checked
async def convert_feather_to_csv(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_feather(input_path)
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.csv", "text/csv",
        convert
    )

@router.post("/feather-to-parquet") # checked
async def convert_feather_to_parquet(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    def convert(input_path, output_path):
        df = pd.read_feather(input_path)
        df.to_parquet(output_path, index=False, engine='pyarrow')
        
    return await handle_conversion(
        background_tasks, input_file,
        "converted.parquet", "application/vnd.apache.parquet",
        convert
    )
