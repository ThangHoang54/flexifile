# 🔁 Converters

<p>
  <img src="https://img.shields.io/badge/Pattern-Legacy%20Bridge-f59e0b?style=flat-square"/>
  <img src="https://img.shields.io/badge/Interface-BaseConverter-6366f1?style=flat-square"/>
</p>

---

## 🧱 Components

| Layer | Location | Purpose |
|------|----------|---------|
| Wrappers | `app/services/converters/` | Unified `convert()` interface |
| Legacy logic | `app/services/legacy/` | Actual conversion functions |
| Routing | `app/api/routes/*` | Validates input and delegates |

---

## 🧭 Legacy Mapping

Legacy modules expose async functions named:

```
convert_<source>_to_<target>
```

`LegacyModuleConverter` discovers them and builds:

```
supported_targets = { "pdf": ["docx", "txt"], ... }
```

This map is used by the API layer to validate conversions and build `/formats/*`.

---

## ➕ Add a Conversion Path

1. Add a new `convert_<source>_to_<target>` function in the legacy module.
2. The route will pick it up automatically via `supported_targets`.
3. Add tests if coverage is required for the new path.

---

<p align="center">
  <sub>← <a href="../README.md">Back to Backend README</a></sub>
</p>
