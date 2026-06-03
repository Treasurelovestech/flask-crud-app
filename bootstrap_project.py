#!/usr/bin/env python3
"""
Python Project Bootstrap script.
Automatically generates the standard Flask + SQLite workspace directory structure 
and sets up initial files to prevent manual 'mkdir' typos.
"""

import os
import pathlib

def bootstrap_project():
    print("🚀 Auto-generating Flask workspace directory structure...")

    # 1. Define standard Flask subdirectory nodes
    directories = [
        "templates",
        "static",
        "static/css",
        "static/js",
        "static/images"
    ]

    for dir_path in directories:
        # Using pathlib for modern, cross-platform path manipulation
        path = pathlib.Path(dir_path)
        if not path.exists():
            path.mkdir(parents=True, exist_ok=True)
            print(f"✅ Created directory: {path}/")
        else:
            print(f"ℹ️ Directory already exists: {path}/")

if __name__ == "__main__":
    bootstrap_project()
    print("\n🎉 Workspace directory structure generated successfully!")
