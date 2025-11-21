export type LifecycleStatus = "Complete" | "Active" | "Queued" | "Pending";

export type LifecycleStage = {
  id: string;
  title: string;
  description: string;
  purpose: string;
  accountability: string;
  deliverable: string;
  status: LifecycleStatus;
  progress: number;
  dueDate: string;
  signal: string;
};

export const PERFORMANCE_STAGES: LifecycleStage[] = [
  {
    id: "01",
    title: "Risk Assessment",
    description:
      "Check the eligibility of components for performance testing based on risk scoring methodology and threat analysis.",
    purpose:
      "To check the eligibility of the components for performance testing on the basis of a risk score.",
    accountability: "Performance Test Lead/Manager",
    deliverable: "Performance Testing Risk Assessment Document",
    status: "Complete",
    progress: 100,
    dueDate: "Completed 05 Nov",
    signal: "Risk matrix finalized",
  },
  {
    id: "02",
    title: "Requirement Gathering & Analysis",
    description:
      "Understand client expectations, business objectives, and technical constraints to establish comprehensive non-functional requirements.",
    purpose: "To understand the client's expectation and conclude the requirements",
    accountability: "Performance Test Lead/Manager",
    deliverable: "Non-Functional Requirement Document (Performance Testing Requirement Document)",
    status: "Complete",
    progress: 100,
    dueDate: "Completed 07 Nov",
    signal: "SLA thresholds approved",
  },
  {
    id: "03",
    title: "Performance Test Planning",
    description:
      "Develop comprehensive test strategy, define scope, identify resources, and establish timeline with key milestones.",
    purpose: "To prepare test strategy as per Non-Functional Requirement",
    accountability: "Performance Test Lead/Manager",
    deliverable: "Performance Test Plan Document",
    status: "Active",
    progress: 85,
    dueDate: "Due 13 Nov",
    signal: "Strategy under final review",
  },
  {
    id: "04",
    title: "Performance Test Design (Scripting)",
    description:
      "Create, validate, and parameterize test scripts following approved performance test plan and coding standards.",
    purpose: "To create the test scripts as per the approved Performance Test Plan",
    accountability:
      "Performance Test Team Members (Engineer (Create)/Analyst (Create)/Lead (Create/Review)/Manager (Review))",
    deliverable: "Performance Test Scripts",
    status: "Active",
    progress: 62,
    dueDate: "Due 15 Nov",
    signal: "7 scripts staged for QA",
  },
  {
    id: "05",
    title: "Workload Modelling",
    description:
      "Design realistic workload scenarios by analyzing production patterns, user distribution, and transaction volumes.",
    purpose:
      "To create the workload scenario as per the approved Performance Test Plan using test scripts",
    accountability: "Performance Test Team Members (Engineer/Analyst)",
    deliverable: "Performance Test Scenarios",
    status: "Queued",
    progress: 28,
    dueDate: "Starts 16 Nov",
    signal: "Scenario templates ready",
  },
  {
    id: "06",
    title: "Performance Test Execution & Result Analysis",
    description:
      "Execute performance tests across environments, monitor system behavior, capture metrics, and analyze results against baseline.",
    purpose:
      "To execute the performance tests as per timelines documented in the approved Performance Test Plan and analyse the test results",
    accountability: "Performance Test Team Members (Engineer/Analyst)",
    deliverable: "Individual Test Results",
    status: "Queued",
    progress: 15,
    dueDate: "Starts 18 Nov",
    signal: "Execution env provisioned",
  },
  {
    id: "07",
    title: "Reporting and Recommendation",
    description:
      "Compile comprehensive test report with executive summary, findings, bottleneck analysis, and actionable recommendations.",
    purpose: "To prepare and publish the test report and provide the recommendations",
    accountability: "Performance Test Lead/Manager",
    deliverable: "Final Performance Test Report",
    status: "Pending",
    progress: 0,
    dueDate: "Planned 22 Nov",
    signal: "Template approved",
  },
];
