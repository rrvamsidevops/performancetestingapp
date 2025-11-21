# Performance Loop HQ — Multi-Page Team Application

A collaborative performance testing management platform for teams, built with React Router for multi-page navigation and comprehensive phase questionnaires with test-type-specific questions.

## Project Overview

Performance Loop HQ is a team-based web application for managing the complete performance testing lifecycle across seven phases. It provides dedicated pages for dashboard overview, detailed phase tracking with questionnaires tailored to specific test types, team management, reports, and analytics.

## Tech Stack

- **Frontend**: React 18.3.1 + TypeScript 5.8.3
- **Build Tool**: Vite 7.0.0
- **Styling**: Tailwind CSS 3.4.17
- **Routing**: React Router DOM 6.30.1
- **State Management**: Zustand 4.4.7 (installed but not yet used)
- **Icons**: Lucide React 0.533.0

## Application Structure

```
src/
├── layouts/
│   └── MainLayout.tsx              # Sidebar navigation + header layout
├── pages/
│   ├── Dashboard.tsx               # Overview of all seven phases with stats
│   ├── StageDetail.tsx             # Individual phase with comprehensive questionnaires
│   ├── Team.tsx                    # Team member management and assignments
│   ├── Reports.tsx                 # Documents and deliverables listing
│   └── Analytics.tsx               # Performance metrics and trends
├── components/
│   └── StageCard.tsx               # Reusable phase card component
├── data/
│   ├── performanceStages.ts        # Seven-phase lifecycle data definitions
│   ├── phaseQuestionnaires.ts      # General questionnaires for each phase
│   └── testTypeQuestionnaires.ts   # Test-type-specific questionnaires
├── App.tsx                         # React Router configuration
└── main.tsx                        # Application entry point
```

## Seven Performance Testing Phases

1. **Risk Assessment** - Check eligibility of components for performance testing based on risk scoring
2. **Requirement Gathering & Analysis** - Understand client expectations and establish non-functional requirements
3. **Performance Test Planning** - Develop test strategy and establish timeline with key milestones
4. **Performance Test Design (Scripting)** - Create and validate test scripts following approved plan
5. **Workload Modelling** - Design realistic workload scenarios based on production patterns
6. **Performance Test Execution & Result Analysis** - Execute tests and analyze results against baseline
7. **Reporting and Recommendation** - Compile comprehensive report with findings and recommendations

## Six Performance Test Types

Each test type has tailored questionnaires with 8-10 specific questions:

### 1. Load Testing
Tests system behavior under expected normal and peak load conditions.
- Load Characteristics (4 questions)
- Test Execution Strategy (3 questions)
- Success Criteria (3 questions)

### 2. Stress Testing
Identifies system breaking points and behavior under extreme conditions.
- Stress Test Parameters (3 questions)
- Failure Recovery (3 questions)
- Monitoring & Observation (2 questions)

### 3. Spike Testing
Tests system behavior during sudden, dramatic increases in load.
- Spike Characteristics (4 questions)
- Auto-Scaling Validation (3 questions)
- Performance Expectations (3 questions)

### 4. Endurance Testing
Validates system stability over extended periods to detect memory leaks.
- Endurance Test Configuration (3 questions)
- Monitoring Focus Areas (3 questions)
- Stability Criteria (3 questions)

### 5. Scalability Testing
Tests the system's ability to scale resources up or down efficiently.
- Scaling Dimensions (3 questions)
- Performance Metrics (3 questions)
- Cost Analysis (2 questions)

### 6. Volume Testing
Tests system behavior with large volumes of data.
- Data Volume Parameters (3 questions)
- Performance with Volume (3 questions)
- Storage & Indexing (3 questions)

## Key Features

### Navigation & Routing
- **Persistent Sidebar**: Navigation menu with Dashboard, Team, Reports, Analytics
- **Mobile Responsive**: Collapsible sidebar with overlay for mobile devices
- **Route Structure**:
  - `/` - Dashboard (phase overview with stats)
  - `/stage/:id` - Stage detail page with questionnaires (01-07)
  - `/team` - Team management
  - `/reports` - Reports and deliverables
  - `/analytics` - Performance analytics

### Dashboard Page
- Overall progress statistics (total progress, active phases, completed phases)
- Grid view of all seven phases as interactive cards
- Click-through to detailed stage pages

### Stage Detail Pages with Test-Type-Specific Questionnaires

**NEW: Test Type Selection**
- Dropdown selector to choose performance test type
- Switches between general phase questionnaire and test-type-specific questions
- Form data resets when switching test types
- Visual indicator showing selected test type and description

**Questionnaire Features**
- Dynamic form rendering based on selected test type
- Multiple input types: text, textarea, select, radio, multiselect, number, date
- Helper text and tooltips for contextual guidance
- Required field indicators with visual markers
- Placeholder text with example answers
- Section organization for logical grouping
- Save progress functionality (currently mock)

**Available Questionnaires**
- **General Phase Questionnaires**: 7 phases × 3-4 sections × 2-4 questions each = ~50 questions
- **Test Type Questionnaires**: 6 test types × 3 sections × 3-4 questions each = ~60 questions
- **Total**: Over 110 curated questions covering all testing scenarios

### Question Types Supported
- **Text Input**: Short answers, names, dates
- **Textarea**: Long-form responses, descriptions
- **Select Dropdown**: Single choice from predefined options
- **Radio Buttons**: Single selection with visible options
- **Multi-select Checkboxes**: Multiple selections allowed
- **Number Input**: Numeric values with validation
- **Date Input**: Date pickers for timeline tracking

### Team Management
- Team member cards with role, email, and phase assignments
- Invite member modal (mock functionality)
- Team statistics (total members, active assignments, unique roles)

### Reports & Analytics
- List of phase deliverables with status (Published/Draft)
- Mock download functionality
- Analytics dashboard with key metrics and trends
- Resource allocation visualization
- Recent activity feed

## Development Commands

- **Build**: `npm run build` - Production build to `dist/` directory
- **Development**: `npm run dev` - Start Vite dev server (not used in Youware platform)
- **Preview**: `npm run preview` - Preview production build locally

## Current Implementation Status

### ✅ Completed
- Multi-page routing with React Router
- Responsive sidebar navigation layout
- Dashboard with phase cards and statistics
- Test type selector with 6 testing methodologies
- Comprehensive questionnaires for all seven phases
- Test-type-specific questionnaires with tailored questions
- Dynamic form rendering with multiple input types
- Helper text and tooltips for guidance
- Team management page with mock data
- Reports listing page
- Analytics dashboard with visualizations
- Production build validated

### 🔄 Not Yet Implemented
- **Backend Integration**: All data is currently mock/static
- **Persistent Storage**: Questionnaire responses are local (not saved to database)
- **Form Validation**: Required field checks not enforced on save
- **Authentication**: No user login or access control
- **Real-time Collaboration**: No multi-user sync
- **Edit Functionality**: Stage metadata cannot be modified
- **File Upload/Download**: Report downloads are placeholder buttons
- **Progress Calculation**: Automatic progress based on completed questions
- **Test Type Persistence**: Selected test type not saved across sessions

## Data Architecture

### Test Type Questionnaire System

```typescript
// Test Type Definition
type TestType =
  | "Load Testing"
  | "Stress Testing"
  | "Spike Testing"
  | "Endurance Testing"
  | "Scalability Testing"
  | "Volume Testing";

// Test Type Questionnaire Structure
type TestTypeQuestionnaire = {
  testType: TestType;
  description: string;        // Purpose and methodology description
  sections: QuestionnaireSection[];
};

// Questionnaire Selection Logic
// 1. User selects test type from dropdown
// 2. Component loads test-type-specific questionnaire
// 3. If no test type selected, shows general phase questionnaire
// 4. Form data resets when switching test types
```

### Question Structure
```typescript
type Question = {
  id: string;              // Unique identifier (e.g., "load-01", "stress-03")
  question: string;        // Question text
  type: QuestionType;      // Input type (text, textarea, select, etc.)
  helperText?: string;     // Contextual guidance
  required: boolean;       // Mandatory field flag
  options?: string[];      // For select/radio/multiselect
  placeholder?: string;    // Example input
};
```

## Next Steps for Backend Integration

When ready to add persistence and collaboration features:

1. **Enable Youware Backend MCP Tool** in project settings
2. **Implement Data Models**:
   - `test_instances` table: phase_id, test_type, created_at, user_id
   - `questionnaire_responses` table: test_instance_id, question_id, answer, updated_at
   - `team_members` table: user_id, role, email, phase_assignments
   - `reports` table: phase_id, test_type, status, file_url
3. **Add Authentication**: User login and role-based access control
4. **Sync State**: Replace local state with API calls to backend
5. **Test Type Persistence**: Save selected test type per phase
6. **Progress Tracking**: Calculate completion based on answered questions
7. **Form Validation**: Server-side validation for required fields
8. **File Management**: R2 storage for document uploads/downloads

## Design System

- **Typography**: Playfair Display (headings), Inter (body)
- **Color Palette**: Slate (primary), Sky (active), Emerald (complete), Amber (queued), Violet (test types)
- **Layout**: 12-column responsive grid with 8-point spacing scale
- **Components**: Glass-morphism panels with subtle shadows and backdrop blur
- **Forms**: Consistent input styling with focus states and validation
- **Icons**: Lucide React for consistent iconography

## Usage Guide

### How to Use Test Type Questionnaires

1. Navigate to any phase detail page (e.g., Phase 03 - Performance Test Planning)
2. Select a performance test type from the dropdown:
   - **Load Testing** - For normal/peak load validation
   - **Stress Testing** - To find system breaking points
   - **Spike Testing** - For sudden traffic increases
   - **Endurance Testing** - For long-duration stability
   - **Scalability Testing** - To validate scaling efficiency
   - **Volume Testing** - For large data volume scenarios
3. Fill out the test-type-specific questions
4. Click "Save Progress" to store responses (currently mock)
5. Switch test types as needed (form data resets)

### When to Use Each Test Type

- **Load Testing**: Validate SLA compliance under expected traffic
- **Stress Testing**: Identify capacity limits and failure modes
- **Spike Testing**: Test Black Friday/campaign scenarios
- **Endurance Testing**: Find memory leaks before production
- **Scalability Testing**: Plan infrastructure for growth
- **Volume Testing**: Ensure performance with large datasets

## Notes for Future Development

- All current data is mock/in-memory (src/data/)
- Questionnaire responses are component-local state (not persisted)
- Test type selection is not saved across page reloads
- No form validation on submit - all saves succeed
- Team invites are placeholder alerts (no actual email sent)
- Report downloads are non-functional buttons
- Analytics charts are static visualizations
- Consider adding localStorage for draft responses and test type selection
- React Router is configured; no additional routing setup needed
- Test type system is extensible - easy to add new test types or questions
