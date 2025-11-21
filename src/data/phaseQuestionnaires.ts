export type QuestionType = "text" | "textarea" | "select" | "multiselect" | "number" | "date" | "radio";

export type Question = {
  id: string;
  question: string;
  type: QuestionType;
  helperText?: string;
  required: boolean;
  options?: string[];
  placeholder?: string;
};

export type QuestionnaireSection = {
  sectionTitle: string;
  questions: Question[];
};

export type PhaseQuestionnaire = {
  phaseId: string;
  sections: QuestionnaireSection[];
};

export const PHASE_QUESTIONNAIRES: PhaseQuestionnaire[] = [
  {
    phaseId: "01",
    sections: [
      {
        sectionTitle: "Component Identification",
        questions: [
          {
            id: "01-01",
            question: "List all application components/modules to be tested",
            type: "textarea",
            helperText: "Include web services, databases, APIs, UI components, etc.",
            required: true,
            placeholder: "e.g., Login Module, Payment Gateway, Product Catalog API...",
          },
          {
            id: "01-02",
            question: "What is the expected user load for each component?",
            type: "textarea",
            helperText: "Specify concurrent users and transactions per second",
            required: true,
            placeholder: "e.g., Login: 1000 concurrent users, 50 TPS...",
          },
        ],
      },
      {
        sectionTitle: "Risk Scoring Assessment",
        questions: [
          {
            id: "01-03",
            question: "What is the business criticality of each component?",
            type: "select",
            options: ["Critical", "High", "Medium", "Low"],
            helperText: "Critical = Revenue impacting, High = User experience impact",
            required: true,
          },
          {
            id: "01-04",
            question: "Has this component experienced performance issues in production?",
            type: "radio",
            options: ["Yes - Frequent", "Yes - Occasional", "No"],
            required: true,
          },
          {
            id: "01-05",
            question: "Rate the technical complexity of the component (1-10)",
            type: "number",
            helperText: "1 = Simple CRUD, 10 = Complex distributed system",
            required: true,
            placeholder: "1-10",
          },
          {
            id: "01-06",
            question: "What is the expected data volume?",
            type: "text",
            helperText: "e.g., 10M records, 500GB database",
            required: true,
            placeholder: "Specify size and growth rate",
          },
        ],
      },
      {
        sectionTitle: "Risk Matrix & Sign-off",
        questions: [
          {
            id: "01-07",
            question: "Document the calculated risk score and priority ranking",
            type: "textarea",
            helperText: "Use formula: (Criticality × Complexity × Failure History) / 100",
            required: true,
            placeholder: "Component A: Score 85 (High Priority), Component B: Score 45 (Medium)...",
          },
          {
            id: "01-08",
            question: "List components excluded from testing and justification",
            type: "textarea",
            helperText: "Include reason for exclusion (low risk, out of scope, etc.)",
            required: false,
            placeholder: "Static content pages - Low complexity, no user interaction",
          },
          {
            id: "01-09",
            question: "Performance Test Lead approval name and date",
            type: "text",
            required: true,
            placeholder: "Sarah Johnson - 2025-11-05",
          },
        ],
      },
    ],
  },
  {
    phaseId: "02",
    sections: [
      {
        sectionTitle: "Client Requirements & Expectations",
        questions: [
          {
            id: "02-01",
            question: "What are the peak load times and expected user volumes?",
            type: "textarea",
            helperText: "Include time windows, seasonal patterns, marketing campaigns",
            required: true,
            placeholder: "Black Friday: 10,000 concurrent users from 9AM-12PM EST...",
          },
          {
            id: "02-02",
            question: "What are the acceptable response time thresholds?",
            type: "textarea",
            helperText: "Define for each critical transaction (page load, API calls, etc.)",
            required: true,
            placeholder: "Homepage: < 2s, Search: < 1s, Checkout: < 3s...",
          },
          {
            id: "02-03",
            question: "Define the target availability SLA",
            type: "text",
            helperText: "e.g., 99.9% uptime, acceptable downtime per month",
            required: true,
            placeholder: "99.95% uptime (21.6 minutes downtime/month)",
          },
        ],
      },
      {
        sectionTitle: "Non-Functional Requirements",
        questions: [
          {
            id: "02-04",
            question: "What is the maximum acceptable error rate?",
            type: "text",
            helperText: "Percentage of failed transactions or HTTP errors",
            required: true,
            placeholder: "< 0.1% error rate under peak load",
          },
          {
            id: "02-05",
            question: "Define scalability requirements",
            type: "textarea",
            helperText: "Growth projections for next 12-24 months",
            required: true,
            placeholder: "Support 2x current load by Q3 2026, 5x by 2027...",
          },
          {
            id: "02-06",
            question: "What are the resource utilization limits?",
            type: "textarea",
            helperText: "CPU, memory, disk I/O, network bandwidth thresholds",
            required: true,
            placeholder: "CPU: < 70%, Memory: < 80%, Disk I/O: < 60%...",
          },
          {
            id: "02-07",
            question: "Define database performance requirements",
            type: "textarea",
            helperText: "Query response times, connection pool size, transaction rates",
            required: true,
            placeholder: "SELECT queries: < 100ms, INSERT/UPDATE: < 200ms...",
          },
        ],
      },
      {
        sectionTitle: "Approval & Sign-off",
        questions: [
          {
            id: "02-08",
            question: "Client stakeholder approval details",
            type: "text",
            required: true,
            placeholder: "John Doe, VP Engineering - Approved 2025-11-07",
          },
          {
            id: "02-09",
            question: "Document any scope limitations or constraints",
            type: "textarea",
            helperText: "Budget limits, timeline constraints, technology restrictions",
            required: false,
            placeholder: "Testing limited to production-like environment, no mainframe access...",
          },
        ],
      },
    ],
  },
  {
    phaseId: "03",
    sections: [
      {
        sectionTitle: "Test Strategy & Approach",
        questions: [
          {
            id: "03-01",
            question: "What types of performance tests will be conducted?",
            type: "multiselect",
            options: [
              "Load Testing",
              "Stress Testing",
              "Spike Testing",
              "Endurance Testing",
              "Scalability Testing",
              "Volume Testing",
            ],
            helperText: "Select all applicable test types",
            required: true,
          },
          {
            id: "03-02",
            question: "Define the test environment topology",
            type: "textarea",
            helperText: "Servers, load balancers, databases, network configuration",
            required: true,
            placeholder: "2 web servers, 1 app server, 1 DB server (PostgreSQL), AWS us-east-1...",
          },
          {
            id: "03-03",
            question: "What performance testing tools will be used?",
            type: "textarea",
            helperText: "List primary and backup tools with versions",
            required: true,
            placeholder: "JMeter 5.6, Gatling 3.9, New Relic for monitoring...",
          },
        ],
      },
      {
        sectionTitle: "Resource Planning",
        questions: [
          {
            id: "03-04",
            question: "List team members and their roles",
            type: "textarea",
            helperText: "Include test lead, engineers, analysts, reviewers",
            required: true,
            placeholder: "Sarah (Lead), Michael (Script Developer), Emily (Analyst)...",
          },
          {
            id: "03-05",
            question: "Define the test execution schedule",
            type: "textarea",
            helperText: "Include preparation, execution, analysis, and reporting timelines",
            required: true,
            placeholder: "Week 1: Script dev, Week 2-3: Execution, Week 4: Analysis & Report...",
          },
          {
            id: "03-06",
            question: "What is the estimated budget for testing activities?",
            type: "text",
            helperText: "Include tool licenses, infrastructure, team costs",
            required: false,
            placeholder: "$50,000 (Tools: $15K, Infrastructure: $20K, Team: $15K)",
          },
        ],
      },
      {
        sectionTitle: "Entry & Exit Criteria",
        questions: [
          {
            id: "03-07",
            question: "Define test entry criteria",
            type: "textarea",
            helperText: "Prerequisites before testing can begin",
            required: true,
            placeholder: "Environment ready, test data loaded, scripts reviewed, baseline established...",
          },
          {
            id: "03-08",
            question: "Define test exit criteria",
            type: "textarea",
            helperText: "Conditions for test completion and sign-off",
            required: true,
            placeholder: "All scenarios executed, SLA thresholds met, no critical defects...",
          },
          {
            id: "03-09",
            question: "Performance Test Lead approval",
            type: "text",
            required: true,
            placeholder: "Sarah Johnson - Approved 2025-11-13",
          },
        ],
      },
    ],
  },
  {
    phaseId: "04",
    sections: [
      {
        sectionTitle: "Scripting Environment Setup",
        questions: [
          {
            id: "04-01",
            question: "What scripting language/tool will be used?",
            type: "select",
            options: ["JMeter (Java/Groovy)", "Gatling (Scala)", "LoadRunner (C)", "K6 (JavaScript)", "Locust (Python)", "Other"],
            required: true,
          },
          {
            id: "04-02",
            question: "Document the version control repository details",
            type: "text",
            helperText: "Git repo URL, branch naming convention",
            required: true,
            placeholder: "https://github.com/company/perf-scripts, main branch",
          },
        ],
      },
      {
        sectionTitle: "Script Development",
        questions: [
          {
            id: "04-03",
            question: "List all user scenarios to be scripted",
            type: "textarea",
            helperText: "Based on approved test plan and business flows",
            required: true,
            placeholder: "Login, Browse Products, Add to Cart, Checkout, Search...",
          },
          {
            id: "04-04",
            question: "Define parameterization strategy",
            type: "textarea",
            helperText: "How will test data be externalized and managed?",
            required: true,
            placeholder: "CSV files for user credentials, JSON for product data, database for orders...",
          },
          {
            id: "04-05",
            question: "What correlation techniques will be used?",
            type: "textarea",
            helperText: "Dynamic values extraction (session IDs, tokens, etc.)",
            required: true,
            placeholder: "Extract JWT from login response, capture CSRF tokens, session cookies...",
          },
          {
            id: "04-06",
            question: "Define think time and pacing strategy",
            type: "textarea",
            helperText: "Delays between actions to simulate real user behavior",
            required: true,
            placeholder: "Random think time 2-5s between steps, pacing 10-15s per iteration...",
          },
        ],
      },
      {
        sectionTitle: "Script Review & Validation",
        questions: [
          {
            id: "04-07",
            question: "Document peer review results",
            type: "textarea",
            helperText: "Reviewer name, date, issues found, resolution status",
            required: true,
            placeholder: "Reviewed by Michael Chen on 11/15 - Fixed 3 correlation issues...",
          },
          {
            id: "04-08",
            question: "Confirm successful baseline script execution",
            type: "radio",
            options: ["Yes - All scripts passed", "Partial - Some issues", "No - Major failures"],
            required: true,
          },
          {
            id: "04-09",
            question: "Version control commit details",
            type: "text",
            helperText: "Tag or commit hash for approved scripts",
            required: true,
            placeholder: "v1.0-approved, commit sha: abc123def",
          },
        ],
      },
    ],
  },
  {
    phaseId: "05",
    sections: [
      {
        sectionTitle: "Production Analysis",
        questions: [
          {
            id: "05-01",
            question: "Document current production traffic patterns",
            type: "textarea",
            helperText: "Peak hours, average daily users, transaction distribution",
            required: true,
            placeholder: "Peak: 9AM-12PM, 5000 concurrent, 60% browse, 30% search, 10% checkout...",
          },
          {
            id: "05-02",
            question: "What is the user geographic distribution?",
            type: "textarea",
            helperText: "Percentage of users by region/country",
            required: true,
            placeholder: "US: 45%, EU: 30%, APAC: 20%, Other: 5%",
          },
        ],
      },
      {
        sectionTitle: "Workload Scenario Design",
        questions: [
          {
            id: "05-03",
            question: "Define the workload mix (% of each user scenario)",
            type: "textarea",
            helperText: "Based on production logs and business priorities",
            required: true,
            placeholder: "Browse: 40%, Search: 25%, Add to Cart: 20%, Checkout: 10%, Account: 5%",
          },
          {
            id: "05-04",
            question: "What is the ramp-up strategy?",
            type: "textarea",
            helperText: "How will virtual users be introduced over time?",
            required: true,
            placeholder: "Start with 100 users, add 50 every 2 minutes until 1000, hold for 30 min...",
          },
          {
            id: "05-05",
            question: "Define load distribution across locations",
            type: "textarea",
            helperText: "If using distributed load generation",
            required: false,
            placeholder: "US-East: 500 users, US-West: 300, EU: 200...",
          },
        ],
      },
      {
        sectionTitle: "Scenario Validation",
        questions: [
          {
            id: "05-06",
            question: "Confirm scenarios align with NFR requirements",
            type: "radio",
            options: ["Yes - Fully aligned", "Partial - Minor gaps", "No - Needs revision"],
            required: true,
          },
          {
            id: "05-07",
            question: "Document test data volume requirements",
            type: "textarea",
            helperText: "Number of test users, products, orders, etc.",
            required: true,
            placeholder: "10,000 test users, 50,000 products, 100,000 historical orders...",
          },
          {
            id: "05-08",
            question: "Scenario approval by Test Lead",
            type: "text",
            required: true,
            placeholder: "Sarah Johnson - Approved 2025-11-16",
          },
        ],
      },
    ],
  },
  {
    phaseId: "06",
    sections: [
      {
        sectionTitle: "Execution Preparation",
        questions: [
          {
            id: "06-01",
            question: "Confirm test environment is ready and stable",
            type: "radio",
            options: ["Yes - Environment validated", "No - Issues pending"],
            required: true,
          },
          {
            id: "06-02",
            question: "List all monitoring tools configured",
            type: "textarea",
            helperText: "APM, infrastructure monitoring, log aggregation",
            required: true,
            placeholder: "New Relic APM, Grafana, Splunk, CloudWatch...",
          },
          {
            id: "06-03",
            question: "Document baseline performance metrics",
            type: "textarea",
            helperText: "Pre-test system performance benchmarks",
            required: true,
            placeholder: "Avg response: 850ms, CPU: 35%, Memory: 60%, DB connections: 120...",
          },
        ],
      },
      {
        sectionTitle: "Test Execution",
        questions: [
          {
            id: "06-04",
            question: "Record test execution start and end times",
            type: "text",
            required: true,
            placeholder: "Start: 2025-11-18 09:00 UTC, End: 2025-11-18 14:30 UTC",
          },
          {
            id: "06-05",
            question: "Document any execution issues or anomalies",
            type: "textarea",
            helperText: "Environment issues, script failures, unexpected behavior",
            required: false,
            placeholder: "Load balancer timeout at 12:15, resolved by restart...",
          },
          {
            id: "06-06",
            question: "What were the peak observed metrics during testing?",
            type: "textarea",
            helperText: "Response times, throughput, error rates, resource utilization",
            required: true,
            placeholder: "Peak response: 2.3s, Throughput: 450 TPS, Errors: 0.08%, CPU: 82%...",
          },
        ],
      },
      {
        sectionTitle: "Results Analysis",
        questions: [
          {
            id: "06-07",
            question: "Were all SLA thresholds met?",
            type: "radio",
            options: ["Yes - All met", "Partial - Some violations", "No - Multiple failures"],
            required: true,
          },
          {
            id: "06-08",
            question: "List any performance bottlenecks identified",
            type: "textarea",
            helperText: "Database queries, API calls, network latency, etc.",
            required: true,
            placeholder: "Slow product search query (avg 3.2s), database connection pool exhaustion...",
          },
          {
            id: "06-09",
            question: "Compare results against baseline and NFR",
            type: "textarea",
            helperText: "Highlight deviations and improvements",
            required: true,
            placeholder: "15% slower than baseline under peak load, exceeded NFR by 0.5s on checkout...",
          },
          {
            id: "06-10",
            question: "Test Analyst sign-off",
            type: "text",
            required: true,
            placeholder: "David Park - Analysis completed 2025-11-19",
          },
        ],
      },
    ],
  },
  {
    phaseId: "07",
    sections: [
      {
        sectionTitle: "Executive Summary",
        questions: [
          {
            id: "07-01",
            question: "Summarize overall test results (Pass/Fail with justification)",
            type: "textarea",
            helperText: "High-level verdict for stakeholders",
            required: true,
            placeholder: "PASS with recommendations - System handles target load with minor optimizations needed...",
          },
          {
            id: "07-02",
            question: "What is the business impact assessment?",
            type: "textarea",
            helperText: "Revenue risk, user experience impact, competitive positioning",
            required: true,
            placeholder: "Current performance supports 2M monthly users, scaling needed for Q3 growth...",
          },
        ],
      },
      {
        sectionTitle: "Findings & Bottlenecks",
        questions: [
          {
            id: "07-03",
            question: "Document all critical performance issues",
            type: "textarea",
            helperText: "Priority 1 issues requiring immediate attention",
            required: true,
            placeholder: "1. Product search timeout under 800+ concurrent users\n2. Memory leak in session manager...",
          },
          {
            id: "07-04",
            question: "List medium and low priority findings",
            type: "textarea",
            helperText: "Issues that can be addressed in future releases",
            required: false,
            placeholder: "Medium: Image optimization opportunities\nLow: Cache TTL tuning...",
          },
          {
            id: "07-05",
            question: "What is the root cause analysis for major bottlenecks?",
            type: "textarea",
            helperText: "Technical explanation of why issues occurred",
            required: true,
            placeholder: "Search timeout caused by missing index on product_name column, N+1 query pattern...",
          },
        ],
      },
      {
        sectionTitle: "Recommendations",
        questions: [
          {
            id: "07-06",
            question: "Provide short-term optimization recommendations (< 1 month)",
            type: "textarea",
            helperText: "Quick wins and critical fixes",
            required: true,
            placeholder: "1. Add DB index on product_name\n2. Increase connection pool from 100 to 200\n3. Enable query caching...",
          },
          {
            id: "07-07",
            question: "Provide long-term infrastructure recommendations",
            type: "textarea",
            helperText: "Scalability, architecture changes, tool upgrades",
            required: true,
            placeholder: "1. Implement read replicas for DB\n2. Consider CDN for static assets\n3. Evaluate Redis for session storage...",
          },
          {
            id: "07-08",
            question: "What is the estimated effort for each recommendation?",
            type: "textarea",
            helperText: "Man-hours, cost, timeline for implementation",
            required: false,
            placeholder: "DB index: 4 hours\nConnection pool: 2 hours\nRead replicas: 80 hours + $500/month...",
          },
        ],
      },
      {
        sectionTitle: "Final Approval",
        questions: [
          {
            id: "07-09",
            question: "Performance Test Lead approval and report publication date",
            type: "text",
            required: true,
            placeholder: "Sarah Johnson - Published 2025-11-22",
          },
          {
            id: "07-10",
            question: "Stakeholder acknowledgment details",
            type: "textarea",
            helperText: "List all stakeholders who received and acknowledged the report",
            required: false,
            placeholder: "VP Engineering, CTO, Product Manager - Acknowledged 2025-11-23",
          },
        ],
      },
    ],
  },
];
