#!/bin/bash
# ============================================
# MEAN Stack Backend Installation Script
# ============================================

echo ""
echo "================================================"
echo "  MEAN Backend - Automatic Installation"
echo "================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from: https://nodejs.org/"
    exit 1
fi

echo "[1/3] Checking Node.js... OK"
echo "Node version: $(node --version)"
echo ""

# Install dependencies
echo "[2/3] Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: npm install failed!"
    exit 1
fi
echo "Installation successful! OK"
echo ""

# Show next steps
echo "================================================"
echo "  Installation Complete!"
echo "================================================"
echo ""
echo "Next Steps:"
echo ""
echo "1. Start MongoDB (in new terminal):"
echo "   mongosh"
echo ""
echo "2. Start Backend (this terminal):"
echo "   npm start"
echo ""
echo "3. Start Frontend (in another terminal):"
echo "   cd ../frontend"
echo "   npm start"
echo ""
echo "4. Open browser:"
echo "   http://localhost:4200"
echo ""
echo "================================================"
