# SMB Ops ROI Calculator

Professional, shareable ROI dashboard for SMB Ops operations assessments.

## Features

- Dynamic assessment pages at `roi.smb-ops.com/[client-slug]`
- Beautiful visualizations (pie charts, bar charts)
- Breakdown of 5 operational waste categories
- ROI calculations and payback timeline
- Mobile responsive design
- PDF export capability
- Airtable backend for easy data management

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Airtable

1. Create Airtable base following instructions in `/ROI-Calculator-Airtable-Setup.md`
2. Get your API key from https://airtable.com/create/tokens
3. Copy `.env.local.example` to `.env.local`
4. Add your Airtable credentials:

```env
AIRTABLE_API_KEY=patXXXXXXXXXXXXXX
AIRTABLE_BASE_ID=appXXXXXXXXXXXXXX
AIRTABLE_TABLE_NAME=Assessments
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000/denver-hvac-test](http://localhost:3000/denver-hvac-test) (or your test slug)

### 4. Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
# Deploy to production
vercel --prod
```

### 5. Configure Custom Domain

In Vercel dashboard:
1. Go to Settings → Domains
2. Add `roi.smb-ops.com`
3. Update DNS with provided CNAME record

## Usage Workflow

### Creating a New Assessment:

1. **During discovery call:** Use Discovery Call Cheat Sheet
2. **In Airtable:** Create new record with all data
3. **Client Slug:** Use format `city-industry-company` (lowercase, dashes)
   - Example: `denver-hvac-pros`
4. **Share:** Send link `roi.smb-ops.com/denver-hvac-pros`
5. **Present:** Walk through dashboard during final presentation
6. **Export:** Client can save/print PDF for records

## Project Structure

```
/app
  /[slug]           # Dynamic assessment pages
    page.tsx        # Main dashboard
    loading.tsx     # Loading state
    not-found.tsx   # 404 page
  page.tsx          # Home (redirects to SMB Ops)
  layout.tsx        # Root layout
  globals.css       # Global styles

/components
  /layout
    Header.tsx      # Site header
    Footer.tsx      # Site footer
  /roi
    Hero.tsx        # Hero section with total waste
    BreakdownCards.tsx  # 5 waste category cards
    Charts.tsx      # Pie & bar charts
    Solution.tsx    # Recommended package & ROI

/lib
  airtable.ts       # Airtable API client
  types.ts          # TypeScript interfaces
  utils.ts          # Utility functions
```

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Backend:** Airtable
- **Hosting:** Vercel

## Support

For questions or issues:
- Email: drew@smb-ops.com
- Website: https://www.smb-ops.com
