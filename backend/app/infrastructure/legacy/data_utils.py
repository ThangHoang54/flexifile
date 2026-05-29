import asyncio
import pandas as pd
import yaml
import json
from pathlib import Path

# ============ CSV =============== #
async def convert_csv_to_json(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_csv(input_path, encoding='latin1')
        df.to_json(output_path, orient='records', indent=2)
    await asyncio.to_thread(_process)

async def convert_csv_to_xlsx(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_csv(input_path, encoding='latin1')
        df.to_excel(output_path, index=False, engine='openpyxl')
    await asyncio.to_thread(_process)

async def convert_csv_to_yaml(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_csv(input_path, encoding='latin1')
        data_list = df.to_dict(orient='records')
        with open(output_path, 'w', encoding='utf-8') as f:
            yaml.dump(data_list, f, allow_unicode=True, default_flow_style=False)
    await asyncio.to_thread(_process)

async def convert_csv_to_parquet(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_csv(input_path, encoding='latin1')
        df.to_parquet(output_path, index=False, engine='pyarrow')
    await asyncio.to_thread(_process)

async def convert_csv_to_tsv(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_csv(input_path, encoding='latin1')
        df.to_csv(output_path, sep='\t', index=False)
    await asyncio.to_thread(_process)

# ============ JSON =============== #
async def convert_json_to_csv(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_json(input_path, orient='records')
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
    await asyncio.to_thread(_process)

async def convert_json_to_yaml(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with open(input_path, 'r', encoding='utf-8') as f_in:
            data = json.load(f_in)
        with open(output_path, 'w', encoding='utf-8') as f_out:
            yaml.dump(data, f_out, allow_unicode=True, default_flow_style=False)
    await asyncio.to_thread(_process)

async def convert_json_to_ndjson(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_json(input_path, orient='records')
        df.to_json(output_path, orient='records', lines=True)
    await asyncio.to_thread(_process)

# ========= YAML / YML ============ #
async def convert_yaml_to_json(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with open(input_path, 'r', encoding='utf-8') as f_in:
            data = yaml.safe_load(f_in)
        with open(output_path, 'w', encoding='utf-8') as f_out:
            json.dump(data, f_out, indent=2)
    await asyncio.to_thread(_process)

async def convert_yml_to_json(input_path: Path, output_path: Path) -> None: # checked
    await convert_yaml_to_json(input_path, output_path)

# ============ XLSX =============== #
async def convert_xlsx_to_csv(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_excel(input_path, engine='openpyxl')
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
    await asyncio.to_thread(_process)

async def convert_xlsx_to_json(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_excel(input_path, engine='openpyxl')
        df.to_json(output_path, orient='records', indent=2)
    await asyncio.to_thread(_process)

async def convert_xlsx_to_parquet(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_excel(input_path, engine='openpyxl')
        df.to_parquet(output_path, index=False, engine='pyarrow')
    await asyncio.to_thread(_process)

# ============ PARQUET =============== #
async def convert_parquet_to_csv(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_parquet(input_path, engine='pyarrow')
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
    await asyncio.to_thread(_process)

async def convert_parquet_to_feather(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_parquet(input_path, engine='pyarrow')
        df.to_feather(output_path)
    await asyncio.to_thread(_process)

async def convert_parquet_to_json(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_parquet(input_path, engine='pyarrow')
        df.to_json(output_path, orient='records', indent=2)
    await asyncio.to_thread(_process)

# ============ XML =============== #
async def convert_xml_to_csv(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_xml(input_path)
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
    await asyncio.to_thread(_process)

async def convert_xml_to_json(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_xml(input_path)
        df.to_json(output_path, orient='records', indent=2)
    await asyncio.to_thread(_process)

# ============ NDJSON =============== #
async def convert_ndjson_to_json(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_json(input_path, lines=True)
        df.to_json(output_path, orient='records', indent=2)
    await asyncio.to_thread(_process)

async def convert_ndjson_to_csv(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_json(input_path, lines=True)
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
    await asyncio.to_thread(_process)

# ============ TSV =============== #
async def convert_tsv_to_json(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_csv(input_path, sep='\t')
        df.to_json(output_path, orient='records', indent=2)
    await asyncio.to_thread(_process)

async def convert_tsv_to_csv(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_csv(input_path, sep='\t')
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
    await asyncio.to_thread(_process)

# ============ FEATHER =============== #
async def convert_feather_to_csv(input_path: Path, output_path: Path) -> None:
    def _process(): # checked
        df = pd.read_feather(input_path)
        df.to_csv(output_path, index=False, encoding='utf-8-sig')
    await asyncio.to_thread(_process)

async def convert_feather_to_parquet(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        df = pd.read_feather(input_path)
        df.to_parquet(output_path, index=False, engine='pyarrow')
    await asyncio.to_thread(_process)