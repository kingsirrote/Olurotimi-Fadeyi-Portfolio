#!/bin/bash
# ═══════════════════════════════════════════════
# OLUROTIMI FADEYI PORTFOLIO — GitHub Push Script
# Run this once from inside the portfolio folder
# ═══════════════════════════════════════════════

set -e

echo ""
echo "══════════════════════════════════════════"
echo "  Portfolio → GitHub Setup"
echo "══════════════════════════════════════════"
echo ""

# 1. Ask for GitHub username
read -p "  Your GitHub username: " GH_USER
read -p "  Repo name (default: rotimi-fadeyi-portfolio): " REPO_NAME
REPO_NAME=${REPO_NAME:-rotimi-fadeyi-portfolio}

echo ""
echo "  Creating repo: github.com/$GH_USER/$REPO_NAME"
echo ""

# 2. Create the repo on GitHub via API
read -sp "  GitHub Personal Access Token (needs 'repo' scope): " GH_TOKEN
echo ""
echo ""

CREATE_RESPONSE=$(curl -s -X POST \
  -H "Authorization: token $GH_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/user/repos \
  -d "{
    \"name\": \"$REPO_NAME\",
    \"description\": \"Olurotimi Fadeyi — Creative Director Portfolio. Built with Next.js 14, Tailwind CSS, Supabase, and Resend.\",
    \"private\": false,
    \"auto_init\": false
  }")

# Check for errors
if echo "$CREATE_RESPONSE" | grep -q '"errors"'; then
  echo "  Error creating repo. It may already exist — continuing with push."
fi

# 3. Set remote and push
git remote remove origin 2>/dev/null || true
git remote add origin "https://$GH_USER:$GH_TOKEN@github.com/$GH_USER/$REPO_NAME.git"
git branch -M main
git push -u origin main

echo ""
echo "══════════════════════════════════════════"
echo "  Done! Your repo is live at:"
echo "  https://github.com/$GH_USER/$REPO_NAME"
echo ""
echo "  Next steps:"
echo "  1. Import this repo into Vercel or Netlify"
echo "  2. Add your 5 env vars in the platform dashboard"
echo "  3. Connect your custom domain"
echo "══════════════════════════════════════════"
echo ""
