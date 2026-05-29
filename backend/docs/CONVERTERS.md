# 🔁 Converters

<p>
  <img src="https://img.shields.io/badge/Pattern-Adapter%20%2F%20Facade-f59e0b?style=flat-square"/>
  <img src="https://img.shields.io/badge/Interface-BaseConverter-6366f1?style=flat-square"/>
</p>

## 🧱 Components

| Layer | Location | Purpose |
|------|----------|---------|
| Facade | `app/infrastructure/converters/converter_adapter.py` | Routes requests, normalizes extensions, and enforces timeouts |
| Contracts | `app/infrastructure/converters/base.py` | Defines `convert()` and `supported_targets` |
| Legacy Wrappers | `app/infrastructure/legacy/*_utils.py` | The actual Python functions executing FFmpeg, Pandoc, Pillow, etc. |

## 🧭 Legacy Introspection Mapping

To avoid manually mapping 163 conversion routes, FlexiFile uses an introspection bridge. The legacy modules expose async functions named explicitly like this:

```python
async def convert_csv_to_json(input_path: Path, output_path: Path) -> None:
```

The `LegacyModuleConverter` automatically discovers these functions at startup and builds the supported targets dictionary:

```py
supported_targets = { "csv": ["json", "xlsx", "yaml", "parquet", "tsv"], ... }
```
The `ConversionManager` queries this map so the API layer can dynamically build the `/formats/{category}` response.

## ➕ Add a Conversion Path

1. Open the relevant file in `app/infrastructure/legacy/`.

2. Add a new `async def convert_<source>_to_<target>(input_path, output_path)`: function.

3. Ensure the function runs blocking I/O (like Pandas or Pillow) inside `asyncio.to_thread()` to prevent event loop blocking.

4. The API and frontend will automatically pick up the new format pair upon server restart!

<p align="center">
  <sub>← <a href="../README.md">Back to Backend README</a></sub>
</p>
