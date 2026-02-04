# Battle Cards Assistant

## Project Overview

AI-powered sales battle cards application for managing competitive intelligence. Helps track competitor information (strengths, weaknesses, objections, talk tracks) and provides an AI chat interface to query this data for sales insights.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: SQLite with Prisma ORM
- **AI**: Anthropic Claude API
- **Styling**: Tailwind CSS

## Project Structure

```
battle-cards-assistant/
├── app/
│   ├── api/
│   │   ├── ai/route.ts           # AI chat endpoint
│   │   └── competitors/
│   │       ├── route.ts          # GET all, POST new
│   │       └── [id]/route.ts     # GET, PUT, DELETE by ID
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Main dashboard
├── components/
│   ├── AiChat.tsx                # AI chat interface
│   ├── CompetitorCard.tsx        # Display competitor info
│   └── CompetitorForm.tsx        # Add/edit competitor form
├── lib/
│   ├── ai.ts                     # Claude API integration
│   └── db.ts                     # Prisma client singleton
├── prisma/
│   └── schema.prisma             # Database schema
├── CLAUDE.md
└── package.json
```

## Development

### Setup

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY

# Initialize database
npm run db:push

# Start development server
npm run dev
```

### Running the Project

```bash
npm run dev      # Development server at http://localhost:3000
npm run build    # Production build
npm run start    # Production server
```

### Database

```bash
npm run db:push    # Push schema changes to database
npm run db:studio  # Open Prisma Studio GUI
```

## Code Conventions

- React components use "use client" directive for client-side interactivity
- API routes use Next.js App Router conventions
- Form arrays (strengths, weaknesses, etc.) stored as JSON strings in SQLite
- Prisma client singleton pattern to prevent connection issues

## Architecture Notes

- **Single-user app**: No authentication required
- **Manual data entry**: Competitors added via web form
- **AI queries**: Uses Claude to answer questions based on all competitor data
- **SQLite**: Simple file-based database, data stored in `prisma/dev.db`

## Common Tasks

### Add a new competitor field

1. Update `prisma/schema.prisma` with new field
2. Run `npm run db:push`
3. Update `components/CompetitorForm.tsx` to include input
4. Update `components/CompetitorCard.tsx` to display field
5. Update API routes if needed

### Modify AI behavior

Edit the system prompt in `lib/ai.ts` in the `queryBattleCards` function.
