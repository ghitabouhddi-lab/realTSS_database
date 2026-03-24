def check_python_version():
    import sys

    if sys.version_info[:2] != (3, 11):
        raise RuntimeError("Use Python 3.11")
