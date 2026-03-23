import sys

REQUIRED_MAJOR = 3
REQUIRED_MINOR = 11

if sys.version_info[:2] != (REQUIRED_MAJOR, REQUIRED_MINOR):
    raise RuntimeError(
        f"Unsupported Python version: {sys.version}. "
        f"Use Python {REQUIRED_MAJOR}.{REQUIRED_MINOR}."
    )