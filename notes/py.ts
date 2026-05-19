/*
This is a common Windows PATH issue. Here's what's happening and how to fix it:

🔍 What's Causing the Issue
py --version works because py is the Python Launcher for Windows (always available in Windows' system paths)

python --version fails because Windows can't find the actual python.exe file in your system's PATH environment variable

Even though Python 3.11.9 is installed (as shown by py --version), the python command isn't linked properly.

✅ Solutions (from easiest to most thorough)
Solution 1: Use py instead of python (Quick Fix)
Just use py as your Python command:

bash
py --version        # Works already
py your_script.py   # Run scripts
py -m pip install package_name  # Install packages
Solution 2: Add Python to PATH (Permanent Fix)
Option A: During Python Installation (if reinstalling)

Re-run Python installer

✅ Check the box "Add Python to PATH" at the bottom

Click "Modify/Install"

Option B: Manually add to PATH (without reinstalling)

Find where Python is installed:

bash
py -c "import sys; print(sys.executable)"
This shows the full path (e.g., C:\Users\YourName\AppData\Local\Programs\Python\Python311\python.exe)

Add to PATH:

Press Win + X → System → Advanced system settings

Click Environment Variables...

Under System variables or User variables, find and select Path → Edit

Click New and add:
C:\Users\Hatim\AppData\Local\Programs\Python\Python311\python.exe

C:\Users\YourName\AppData\Local\Programs\Python\Python311\
C:\Users\YourName\AppData\Local\Programs\Python\Python311\Scripts\


Click OK on all windows

Restart VS Code (or open a new terminal)

*/