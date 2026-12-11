
# AI ENGINEERING MASTERCLASS
# Phase 1: Absolute Beginner
# Development Environment Setup
# Step 6: Workspace Verification
# Lab 00: Python Execution Test

import sys
import platform
from pathlib import Path

print("AI Engineering Master Class")
print("---------------------------")

print("Python version:", platform.python_version())
print("Architecture:", platform.machine())
print("Interpreter:", sys.executable)
print("Virtual environment:", sys.prefix != sys.base_prefix)
print("Script location:", Path(__file__).resolve())

# Basic calculation test
number_a = 10
number_b = 12

distance = abs(number_a - number_b)

assert distance == 2, "Calculation test failed"

print("Calculation result:", distance)
print("Calculation test: PASSED")
print("Workspace verification: SUCCESSFUL")
