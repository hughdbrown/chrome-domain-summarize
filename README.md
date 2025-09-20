# Domain Tab Summarizer Chrome Extension

A Chrome browser extension that helps identify which domains are taking up too many browser tabs by analyzing all open tabs and showing the top 10 domains by count.

![image](summarized.png)

## Features

- Counts tabs by domain (e.g., `www.google.com` and `mail.google.com` both count as `google.com`)
- Shows top 10 domains with highest tab counts
- Simple popup interface with one-click analysis
- Logs results to console for debugging

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right corner
3. Click "Load unpacked"
4. Select the folder containing this extension
5. The Domain Tab Summarizer icon should appear in your Chrome toolbar

## Usage

1. Click the Domain Tab Summarizer icon in your Chrome toolbar
2. Click the "Analyze Tab Domains" button in the popup
3. View the top 10 domains with their tab counts
4. Check the browser console for detailed logging

## Files Structure

- `manifest.json` - Extension configuration
- `popup.html` - Popup interface HTML
- `popup.js` - Main logic for tab analysis and domain counting
- `background.js` - Background service worker
- `icons/` - Extension icons in SVG format
- `create_icons.html` - Helper file to generate PNG icons if needed

## How It Works

The extension:
1. Uses Chrome's `tabs` API to get all open tabs
2. Extracts and normalizes domain names from tab URLs
3. Counts occurrences of each domain
4. Sorts domains by count and displays top 10
5. Logs detailed results to browser console

## Permissions

- `tabs` - Required to access information about all open tabs
- `activeTab` - Required for tab operations

## Notes

- If you need PNG icons instead of SVG, open `create_icons.html` in a browser and save the generated canvas images
- The extension processes all tabs across all Chrome windows
- Domain extraction removes `www.` prefixes and extracts the base domain

This addin was created using Claude Code from [the `PRD` file](ai/addin.prd).
