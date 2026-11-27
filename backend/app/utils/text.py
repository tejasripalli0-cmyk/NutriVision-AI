import re


def normalize_key(name: str) -> str:
    """'Apple Pie', 'apple-pie' and 'apple_pie' all become 'apple_pie'."""
    return re.sub(r"[^a-z0-9]+", "_", name.strip().lower()).strip("_")
