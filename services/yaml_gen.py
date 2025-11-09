try:
    import yaml  # type: ignore

    def _safe_dump(data: dict) -> str:
        return yaml.safe_dump(data, sort_keys=False, allow_unicode=True)
except Exception:
    import json

    def _safe_dump(data: dict) -> str:
        # Fallback: JSON is valid YAML and is safe to use when PyYAML isn't available.
        return json.dumps(data, ensure_ascii=False, indent=2)


def protocol_to_yaml(data: dict) -> str:
    return _safe_dump(data)
