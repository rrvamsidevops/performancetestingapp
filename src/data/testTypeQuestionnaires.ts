import type { Question, QuestionnaireSection } from "./phaseQuestionnaires";

export type TestType =
  | "Load Testing"
  | "Stress Testing"
  | "Spike Testing"
  | "Endurance Testing"
  | "Scalability Testing"
  | "Volume Testing";

export type TestTypeQuestionnaire = {
  testType: TestType;
  description: string;
  sections: QuestionnaireSection[];
};

export const TEST_TYPE_QUESTIONNAIRES: TestTypeQuestionnaire[] = [
  {
    testType: "Load Testing",
    description:
      "Validates system performance under expected normal and peak load conditions to ensure it meets SLA requirements.",
    sections: [
      {
        sectionTitle: "Load Characteristics",
        questions: [
          {
            id: "load-01",
            question: "What is the expected concurrent user load?",
            type: "number",
            helperText: "Number of simultaneous users the system should support",
            required: true,
            placeholder: "e.g., 1000",
          },
          {
            id: "load-02",
            question: "Define the expected transactions per second (TPS)",
            type: "number",
            helperText: "Average TPS under normal load",
            required: true,
            placeholder: "e.g., 50",
          },
          {
            id: "load-03",
            question: "What is the peak load multiplier?",
            type: "select",
            options: ["1.5x normal", "2x normal", "3x normal", "5x normal", "Custom"],
            helperText: "Peak load relative to normal load",
            required: true,
          },
          {
            id: "load-04",
            question: "Describe the expected user distribution pattern",
            type: "textarea",
            helperText: "Geographic distribution, user roles, access patterns",
            required: true,
            placeholder: "60% from US-East, 30% EU, 10% APAC. 70% read operations, 30% write...",
          },
        ],
      },
      {
        sectionTitle: "Test Execution Strategy",
        questions: [
          {
            id: "load-05",
            question: "Define the ramp-up strategy",
            type: "textarea",
            helperText: "How will users be gradually introduced?",
            required: true,
            placeholder: "Start with 100 users, add 50 every 2 minutes until target load...",
          },
          {
            id: "load-06",
            question: "What is the test duration at peak load?",
            type: "text",
            helperText: "Time to sustain peak load",
            required: true,
            placeholder: "30 minutes",
          },
          {
            id: "load-07",
            question: "Define the ramp-down strategy",
            type: "text",
            helperText: "How will load be decreased after test",
            required: false,
            placeholder: "Reduce by 100 users every minute",
          },
        ],
      },
      {
        sectionTitle: "Success Criteria",
        questions: [
          {
            id: "load-08",
            question: "What is the acceptable response time threshold?",
            type: "text",
            helperText: "Maximum acceptable response time under load",
            required: true,
            placeholder: "95th percentile < 2 seconds",
          },
          {
            id: "load-09",
            question: "Define the acceptable error rate",
            type: "text",
            helperText: "Maximum percentage of failed requests",
            required: true,
            placeholder: "< 0.1%",
          },
          {
            id: "load-10",
            question: "What resource utilization limits must be maintained?",
            type: "textarea",
            helperText: "CPU, memory, disk, network thresholds",
            required: true,
            placeholder: "CPU < 70%, Memory < 80%, Network < 60%...",
          },
        ],
      },
    ],
  },
  {
    testType: "Stress Testing",
    description:
      "Identifies system breaking points and behavior under extreme conditions beyond normal operational capacity.",
    sections: [
      {
        sectionTitle: "Stress Test Parameters",
        questions: [
          {
            id: "stress-01",
            question: "What is the maximum load target to test?",
            type: "text",
            helperText: "Target load significantly above normal capacity",
            required: true,
            placeholder: "10x normal load or until system failure",
          },
          {
            id: "stress-02",
            question: "Define the stress ramp-up rate",
            type: "textarea",
            helperText: "How aggressively will load be increased?",
            required: true,
            placeholder: "Increase by 200 users every minute until failure...",
          },
          {
            id: "stress-03",
            question: "What components are expected to fail first?",
            type: "multiselect",
            options: ["Database", "Application Server", "Load Balancer", "Network", "Storage", "Cache Layer"],
            helperText: "Identify potential bottlenecks",
            required: false,
          },
        ],
      },
      {
        sectionTitle: "Failure Recovery",
        questions: [
          {
            id: "stress-04",
            question: "Define expected system behavior at breaking point",
            type: "textarea",
            helperText: "How should the system degrade gracefully?",
            required: true,
            placeholder: "Return 503 errors, queue requests, circuit breaker activation...",
          },
          {
            id: "stress-05",
            question: "What is the recovery strategy after stress?",
            type: "textarea",
            helperText: "How should system recover once load is reduced?",
            required: true,
            placeholder: "Auto-restart failed services, clear queues, restore connections...",
          },
          {
            id: "stress-06",
            question: "Define acceptable recovery time",
            type: "text",
            helperText: "Time for system to return to normal after stress",
            required: true,
            placeholder: "< 5 minutes",
          },
        ],
      },
      {
        sectionTitle: "Monitoring & Observation",
        questions: [
          {
            id: "stress-07",
            question: "List all monitoring alerts to observe",
            type: "textarea",
            helperText: "System alerts, thresholds, notifications",
            required: true,
            placeholder: "CPU > 90%, Memory exhaustion, Connection pool full, Disk I/O saturation...",
          },
          {
            id: "stress-08",
            question: "What failure modes should be documented?",
            type: "textarea",
            helperText: "Types of failures to capture and analyze",
            required: true,
            placeholder: "Timeouts, out-of-memory errors, database locks, network saturation...",
          },
        ],
      },
    ],
  },
  {
    testType: "Spike Testing",
    description:
      "Tests system behavior during sudden, dramatic increases in load to validate auto-scaling and resilience.",
    sections: [
      {
        sectionTitle: "Spike Characteristics",
        questions: [
          {
            id: "spike-01",
            question: "Define the baseline load before spike",
            type: "number",
            helperText: "Normal user count before spike occurs",
            required: true,
            placeholder: "500",
          },
          {
            id: "spike-02",
            question: "What is the spike load target?",
            type: "number",
            helperText: "Peak concurrent users during spike",
            required: true,
            placeholder: "5000",
          },
          {
            id: "spike-03",
            question: "How quickly should the spike occur?",
            type: "select",
            options: ["Instant (0 seconds)", "< 30 seconds", "1-2 minutes", "2-5 minutes"],
            helperText: "Time to reach peak from baseline",
            required: true,
          },
          {
            id: "spike-04",
            question: "How long should the spike be sustained?",
            type: "text",
            helperText: "Duration at peak load",
            required: true,
            placeholder: "5 minutes",
          },
        ],
      },
      {
        sectionTitle: "Auto-Scaling Validation",
        questions: [
          {
            id: "spike-05",
            question: "Is auto-scaling enabled for this test?",
            type: "radio",
            options: ["Yes", "No - Manual scaling", "No - Fixed capacity"],
            required: true,
          },
          {
            id: "spike-06",
            question: "Define expected auto-scaling triggers",
            type: "textarea",
            helperText: "Metrics that should trigger scaling",
            required: false,
            placeholder: "CPU > 70% for 2 minutes, Request queue > 100...",
          },
          {
            id: "spike-07",
            question: "What is the acceptable scaling response time?",
            type: "text",
            helperText: "Time for additional capacity to come online",
            required: false,
            placeholder: "< 3 minutes",
          },
        ],
      },
      {
        sectionTitle: "Performance Expectations",
        questions: [
          {
            id: "spike-08",
            question: "Define acceptable response time degradation during spike",
            type: "textarea",
            helperText: "How much can performance degrade temporarily?",
            required: true,
            placeholder: "Initial spike: 95th percentile < 5s, After scaling: < 2s...",
          },
          {
            id: "spike-09",
            question: "What is the acceptable error rate during spike?",
            type: "text",
            helperText: "Temporary error threshold",
            required: true,
            placeholder: "< 5% for first 2 minutes, then < 0.5%",
          },
          {
            id: "spike-10",
            question: "Describe expected user experience during spike",
            type: "textarea",
            helperText: "What should users see/experience?",
            required: true,
            placeholder: "Brief delays, queue messages, graceful degradation of non-critical features...",
          },
        ],
      },
    ],
  },
  {
    testType: "Endurance Testing",
    description:
      "Validates system stability over extended periods to detect memory leaks, resource exhaustion, and degradation.",
    sections: [
      {
        sectionTitle: "Endurance Test Configuration",
        questions: [
          {
            id: "endurance-01",
            question: "What is the test duration?",
            type: "select",
            options: ["8 hours", "24 hours", "48 hours", "72 hours", "1 week", "Custom"],
            helperText: "Total test execution time",
            required: true,
          },
          {
            id: "endurance-02",
            question: "Define the sustained load level",
            type: "text",
            helperText: "Percentage of peak load to maintain",
            required: true,
            placeholder: "60-70% of peak load",
          },
          {
            id: "endurance-03",
            question: "Will load vary during the test?",
            type: "radio",
            options: ["Constant load", "Varies with business hours", "Random fluctuations"],
            helperText: "Load pattern over time",
            required: true,
          },
        ],
      },
      {
        sectionTitle: "Monitoring Focus Areas",
        questions: [
          {
            id: "endurance-04",
            question: "List resources to monitor for leaks",
            type: "multiselect",
            options: ["Memory", "Database Connections", "File Handles", "Thread Pools", "Cache Size", "Disk Space"],
            helperText: "Resources that may degrade over time",
            required: true,
          },
          {
            id: "endurance-05",
            question: "Define acceptable resource growth rate",
            type: "textarea",
            helperText: "Thresholds for resource increases over time",
            required: true,
            placeholder: "Memory growth < 5% per 24 hours, Connection pool stable...",
          },
          {
            id: "endurance-06",
            question: "What is the monitoring interval?",
            type: "text",
            helperText: "How frequently to collect metrics",
            required: true,
            placeholder: "Every 5 minutes",
          },
        ],
      },
      {
        sectionTitle: "Stability Criteria",
        questions: [
          {
            id: "endurance-07",
            question: "Define acceptable response time variation",
            type: "text",
            helperText: "Max deviation from baseline over time",
            required: true,
            placeholder: "± 10% from hour 1 baseline",
          },
          {
            id: "endurance-08",
            question: "What is the acceptable error rate over time?",
            type: "text",
            helperText: "Consistent error threshold",
            required: true,
            placeholder: "< 0.1% throughout entire test",
          },
          {
            id: "endurance-09",
            question: "Describe expected system behavior at test end",
            type: "textarea",
            helperText: "System should remain stable and responsive",
            required: true,
            placeholder: "No memory leaks, stable response times, all connections healthy...",
          },
        ],
      },
    ],
  },
  {
    testType: "Scalability Testing",
    description:
      "Tests the system's ability to scale resources up or down to handle varying load levels efficiently.",
    sections: [
      {
        sectionTitle: "Scaling Dimensions",
        questions: [
          {
            id: "scalability-01",
            question: "What scaling approach will be tested?",
            type: "multiselect",
            options: ["Horizontal Scaling (add servers)", "Vertical Scaling (increase resources)", "Both"],
            helperText: "Type of scaling to validate",
            required: true,
          },
          {
            id: "scalability-02",
            question: "Define the scaling increments to test",
            type: "textarea",
            helperText: "Steps of capacity increase",
            required: true,
            placeholder: "1 server → 2 servers → 4 servers → 8 servers...",
          },
          {
            id: "scalability-03",
            question: "What is the target scaling factor?",
            type: "text",
            helperText: "How many times should system scale?",
            required: true,
            placeholder: "10x capacity",
          },
        ],
      },
      {
        sectionTitle: "Performance Metrics",
        questions: [
          {
            id: "scalability-04",
            question: "Define expected throughput increase per scaling increment",
            type: "textarea",
            helperText: "Linear, sub-linear, or super-linear scaling?",
            required: true,
            placeholder: "2x servers = 1.8x throughput (90% efficiency)...",
          },
          {
            id: "scalability-05",
            question: "What is the acceptable scaling efficiency?",
            type: "text",
            helperText: "Minimum efficiency percentage",
            required: true,
            placeholder: "> 80% linear scaling",
          },
          {
            id: "scalability-06",
            question: "Document any scaling bottlenecks",
            type: "textarea",
            helperText: "Components that don't scale linearly",
            required: false,
            placeholder: "Database single master, shared cache layer, license limits...",
          },
        ],
      },
      {
        sectionTitle: "Cost Analysis",
        questions: [
          {
            id: "scalability-07",
            question: "Calculate cost per additional capacity unit",
            type: "text",
            helperText: "Infrastructure cost for each scaling step",
            required: false,
            placeholder: "$200/month per additional server",
          },
          {
            id: "scalability-08",
            question: "Define the cost-benefit threshold",
            type: "textarea",
            helperText: "When does scaling become cost-inefficient?",
            required: false,
            placeholder: "Beyond 8 servers, efficiency drops below 70%, not cost-effective...",
          },
        ],
      },
    ],
  },
  {
    testType: "Volume Testing",
    description:
      "Tests system behavior with large volumes of data in databases, queues, or storage to identify data-related bottlenecks.",
    sections: [
      {
        sectionTitle: "Data Volume Parameters",
        questions: [
          {
            id: "volume-01",
            question: "Define the target data volume for testing",
            type: "textarea",
            helperText: "Size of data in databases, files, caches",
            required: true,
            placeholder: "Database: 100M records, File storage: 10TB, Cache: 50GB...",
          },
          {
            id: "volume-02",
            question: "What is the expected data growth rate?",
            type: "text",
            helperText: "Annual or monthly data growth",
            required: true,
            placeholder: "20% per year, 1M new records/month",
          },
          {
            id: "volume-03",
            question: "Describe the data distribution pattern",
            type: "textarea",
            helperText: "Hot vs cold data, access patterns",
            required: true,
            placeholder: "20% hot data (accessed daily), 80% cold data (archived)...",
          },
        ],
      },
      {
        sectionTitle: "Performance with Volume",
        questions: [
          {
            id: "volume-04",
            question: "Define acceptable query performance with large datasets",
            type: "textarea",
            helperText: "Response times for searches, reports, analytics",
            required: true,
            placeholder: "Search: < 2s for 100M records, Reports: < 10s, Aggregations: < 30s...",
          },
          {
            id: "volume-05",
            question: "What is the impact on backup/restore times?",
            type: "text",
            helperText: "Acceptable backup window",
            required: true,
            placeholder: "Full backup < 4 hours, incremental < 30 minutes",
          },
          {
            id: "volume-06",
            question: "Document data archival strategy",
            type: "textarea",
            helperText: "How old data will be managed",
            required: false,
            placeholder: "Archive records > 2 years to cold storage, compress 90%, retain indexes...",
          },
        ],
      },
      {
        sectionTitle: "Storage & Indexing",
        questions: [
          {
            id: "volume-07",
            question: "Validate index performance with volume",
            type: "textarea",
            helperText: "Index strategies and their effectiveness",
            required: true,
            placeholder: "B-tree indexes on primary keys, composite indexes for common queries...",
          },
          {
            id: "volume-08",
            question: "Define storage capacity planning",
            type: "textarea",
            helperText: "Current capacity, headroom, expansion plan",
            required: true,
            placeholder: "Current: 50TB used of 100TB, 50% headroom, expand every 18 months...",
          },
          {
            id: "volume-09",
            question: "Document data cleanup policies",
            type: "textarea",
            helperText: "Retention, deletion, purging strategies",
            required: false,
            placeholder: "Delete temporary data after 7 days, purge logs after 90 days...",
          },
        ],
      },
    ],
  },
];
