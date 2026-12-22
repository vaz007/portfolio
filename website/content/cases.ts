/**
 * Case studies for employed work. Source: the owner's brief of December 2026 (see docs/content-record.md).
 * Employer work stays conceptual: no internal names, endpoints, prompts, volumes or customer names.
 */
export type CaseSection = {
  id: string;
  title: string;
  body: string[];
  points?: string[];
  /** Conceptual flow, left to right. Each inner array is one stage with parallel parts. */
  diagram?: { label: string; stages: string[][] };
};

export type CaseStudy = {
  slug: string;
  org: string;
  title: string;
  summary: string;
  role: string;
  period: string;
  place: string;
  status?: string;
  metrics?: { value: string; label: string }[];
  sections: CaseSection[];
  footnote?: string;
};

export const cases: CaseStudy[] = [
  {
    slug: 'flexiloans',
    org: 'FlexiLoans',
    title: 'Modernising cloud infrastructure at scale',
    summary:
      'Three years of platform engineering: moving the service estate to Kubernetes, bringing the AWS bill down, shortening recovery and making delivery routine.',
    role: 'Team Lead, Platform Engineering',
    period: 'Feb 2023 – Feb 2026',
    place: 'Mumbai, India',
    metrics: [
      { value: '108+ → ~70', label: 'services, after moving from ECS to EKS' },
      { value: '40%', label: 'faster application startup' },
      { value: '$75k → $50k', label: 'approximate monthly AWS spend' },
      { value: '5 h → 3.5 h', label: 'regional failover time' },
    ],
    sections: [
      {
        id: 'migration',
        title: 'Cloud migration',
        body: [
          'More than 108 services ran on Amazon ECS. I led their migration to Amazon EKS and consolidated the estate to approximately 70 services along the way.',
          'Reusable Terraform modules described the foundations, so environments were built the same way each time: VPC networking and subnets, EKS, EC2, RDS and IAM.',
        ],
        points: ['Application startup time fell by 40%.', 'Delivery moved to GitOps with ArgoCD on Kubernetes.'],
        diagram: {
          label: 'Migration from ECS to EKS',
          stages: [['108+ services on ECS'], ['Terraform modules'], ['EKS with ArgoCD'], ['~70 services']],
        },
      },
      {
        id: 'cost',
        title: 'Infrastructure cost optimisation',
        body: [
          'Monthly AWS spend came down from approximately $75,000 to $50,000, about $25,000 a month or $300,000 annualised.',
          'The savings came from Spot Instances, rightsizing, resource optimisation and architectural changes rather than from any single switch.',
        ],
        points: [
          'Lambda-based telemetry made cost visible as it accrued.',
          'Long-term log archival moved to CloudWatch and S3.',
        ],
        diagram: {
          label: 'Where the savings came from',
          stages: [
            ['Cost telemetry'],
            ['Spot Instances', 'Rightsizing', 'Architecture changes'],
            ['Lower monthly spend'],
          ],
        },
      },
      {
        id: 'recovery',
        title: 'Resilience and disaster recovery',
        body: [
          'I built disaster recovery workflows across the AWS Mumbai and Hyderabad regions, reducing failover time from five hours to three and a half.',
        ],
        diagram: {
          label: 'Recovery across two regions',
          stages: [['Mumbai region'], ['Recovery workflow'], ['Hyderabad region']],
        },
      },
      {
        id: 'platform',
        title: 'Developer productivity and platform reliability',
        body: [
          'A platform is only as good as how calmly teams can change what runs on it, so the work extended to delivery, access and visibility.',
        ],
        points: [
          'Re-architected role-based access control and machine-to-machine authentication with SuperTokens and Casbin.',
          'Built self-hosted observability with Grafana, Loki and Prometheus, and worked on moving off Datadog.',
          'Added database CI/CD with Bytebase and code quality checks with SonarQube.',
          'Worked on enterprise networking with Sophos site-to-site VPNs and Pritunl.',
        ],
        diagram: {
          label: 'Delivery and visibility',
          stages: [['Code and quality checks'], ['GitHub and ArgoCD'], ['EKS'], ['Metrics and logs']],
        },
      },
    ],
  },
  {
    slug: 'moneycontrol',
    org: 'Moneycontrol, Network18',
    title: 'Agent orchestration for financial intelligence',
    summary:
      'A model-agnostic agent harness, a finance GPT and an AI stock screener, built so complex market information is easier to find and understand.',
    role: 'Team Lead, Artificial Intelligence / Technical Lead',
    period: 'Mar 2026 – Present',
    place: 'Mumbai, India',
    sections: [
      {
        id: 'orchestration',
        title: 'Model orchestration',
        body: [
          'I architected an agent harness that powers a finance GPT for Moneycontrol. Orchestration is model-agnostic: Qwen, Google Gemini and GPT models are integrated through LiteLLM and AirLLM.',
          'I lead the architectural decisions across model selection, prompt engineering, agent orchestration, backend integration and deployment.',
          'I lead and mentor the engineers on this work while keeping hands-on technical ownership.',
        ],
        diagram: {
          label: 'Model-agnostic orchestration',
          stages: [['Question'], ['Agent harness'], ['Qwen', 'Gemini', 'GPT'], ['Structured analysis']],
        },
      },
      {
        id: 'agents',
        title: 'Agent reliability',
        body: [
          'Multi-agent execution loops separate research, reasoning, synthesis and structured market analysis, so each step can be inspected and changed without rewriting the rest.',
        ],
        diagram: {
          label: 'Execution loop',
          stages: [['Research'], ['Reasoning'], ['Synthesis'], ['Structured output']],
        },
      },
      {
        id: 'screener',
        title: 'Structured generation and controlled data access',
        body: [
          'The AI stock screener turns a question in plain language into SQL using Gemini. The database is reached through controlled access, and the model returns structured output rather than free text.',
          'The design principle is that a model may propose a query but should not have open access to financial data.',
        ],
        diagram: {
          label: 'Natural language to SQL',
          stages: [['Plain-language query'], ['Gemini'], ['Controlled access'], ['Structured result']],
        },
      },
      {
        id: 'community',
        title: 'Ongoing: an event-driven discussion platform',
        body: [
          'I am also contributing to the architecture of a financial discussion platform. This is ongoing engineering work, not a completed launch.',
          'It involves Node.js, MySQL, Redis, Elasticsearch, Google Pub/Sub, event-driven workers, a transactional outbox, server-sent events and media infrastructure.',
        ],
        diagram: {
          label: 'Proposed event flow',
          stages: [['API'], ['Database and outbox'], ['Pub/Sub workers'], ['Search', 'Cache', 'Live updates']],
        },
      },
    ],
    footnote: 'Diagrams are conceptual. They show the shape of the design, not internal systems.',
  },
  {
    slug: 'datafree',
    org: 'Datafree',
    title: 'Engineering distributed connectivity and reverse proxy systems',
    summary:
      'Networking, proxy and serverless engineering: getting traffic through reliably, and knowing when it was not.',
    role: 'Senior Full Stack Developer',
    period: 'Nov 2020 – Feb 2023',
    place: 'Sydney, and remote',
    metrics: [{ value: '~250', label: 'IP addresses monitored from Raspberry Pi devices' }],
    sections: [
      {
        id: 'proxy',
        title: 'Reverse proxy engineering',
        body: [
          'I evaluated Apache Traffic Server, HAProxy and Squid against the reverse proxy requirements and implemented an architecture on Apache Traffic Server, with custom Lua plugins to modify HTTP responses, plus logging and log rotation.',
          'A separate Node.js-based architecture integrated HAProxy and Redis across AWS VPC environments for reverse proxying and distributed connectivity.',
        ],
        diagram: {
          label: 'Proxy and control plane',
          stages: [['Clients'], ['Proxy instances'], ['Control-plane services', 'Redis'], ['Cloud infrastructure']],
        },
      },
      {
        id: 'monitoring',
        title: 'Distributed network monitoring',
        body: [
          'Raspberry Pi devices checked approximately 250 IP addresses. Telemetry flowed through Kinesis Firehose and Lambda into S3.',
        ],
        diagram: {
          label: 'Monitoring pipeline',
          stages: [['Raspberry Pi probes'], ['Kinesis Firehose'], ['Lambda'], ['S3']],
        },
      },
      {
        id: 'serverless',
        title: 'Serverless modernisation and delivery',
        body: [
          'I migrated PHP access-control functionality into Node.js microservices on AWS Lambda, and built and maintained backends on Lambda, API Gateway, EC2, RDS and S3.',
        ],
        points: [
          'API authentication, custom domains and logging.',
          'React and Node.js application foundations with AWS Cognito.',
          'Test environments on EC2 with PM2, and work on moving deployments to Docker.',
          'Load testing with Locust; CI/CD with GitHub Actions and CloudFormation.',
          'Query, index and cloud resource optimisation.',
        ],
      },
    ],
    footnote: 'Diagrams are conceptual and anonymised.',
  },
  {
    slug: 'adapt',
    org: 'Adapt Ideations',
    title: 'Building intelligence around physical assets',
    summary:
      'Enterprise IoT asset tracking: connecting devices in the field to APIs and applications that show where things are.',
    role: 'Full Stack Developer',
    period: 'Jul 2018 – Nov 2020',
    place: 'Sydney, Australia',
    metrics: [{ value: '~60%', label: 'faster API responses after adding Redis caching' }],
    sections: [
      {
        id: 'ingestion',
        title: 'Device data to asset visibility',
        body: [
          'I developed Go and React APIs for an enterprise IoT asset-tracking platform: ingesting device data, showing where assets were and supporting geofencing.',
          'The work also covered device management, IoT hardware and an Android application that collected device and location data.',
        ],
        diagram: {
          label: 'From device to screen',
          stages: [['Devices and Android app'], ['Go APIs'], ['Geofencing', 'Redis cache'], ['React application']],
        },
      },
      {
        id: 'latency',
        title: 'Responsive APIs',
        body: [
          'Caching with Redis improved API response times by approximately 60%, which matters when people are looking for something physical.',
        ],
      },
    ],
  },
];

export const work: { title: string; org: string; summary: string; href: string; ongoing?: boolean }[] = [
  {
    title: 'Reverse proxy and network infrastructure',
    org: 'Datafree',
    summary: 'Apache Traffic Server, custom Lua plugins and HAProxy with Redis.',
    href: '/work/datafree#proxy',
  },
  {
    title: 'Enterprise AWS platform modernisation',
    org: 'FlexiLoans',
    summary: 'ECS to EKS, Terraform modules and GitOps delivery.',
    href: '/work/flexiloans#migration',
  },
  {
    title: 'Multi-region disaster recovery',
    org: 'FlexiLoans',
    summary: 'Failover between Mumbai and Hyderabad, down from five hours to 3.5.',
    href: '/work/flexiloans#recovery',
  },
  {
    title: 'Cloud observability platform',
    org: 'FlexiLoans',
    summary: 'Self-hosted Grafana, Loki and Prometheus.',
    href: '/work/flexiloans#platform',
  },
  {
    title: 'Authentication and authorisation architecture',
    org: 'FlexiLoans',
    summary: 'RBAC and machine-to-machine authentication with SuperTokens and Casbin.',
    href: '/work/flexiloans#platform',
  },
  {
    title: 'Agent orchestration for financial intelligence',
    org: 'Moneycontrol',
    summary: 'A model-agnostic harness behind a finance GPT.',
    href: '/work/moneycontrol#orchestration',
  },
  {
    title: 'Natural language to SQL stock screening',
    org: 'Moneycontrol',
    summary: 'Plain-language questions, controlled database access, structured output.',
    href: '/work/moneycontrol#screener',
  },
  {
    title: 'Legal intelligence and multi-stage retrieval',
    org: 'IndyLaw',
    summary: 'Hybrid search, reranking and paragraph-level citations.',
    href: '/work/indylaw#retrieval',
  },
  {
    title: 'IoT asset tracking and geofencing',
    org: 'Adapt Ideations',
    summary: 'Go APIs, Redis caching and asset visibility.',
    href: '/work/adapt#ingestion',
  },
  {
    title: 'Event-driven community platform',
    org: 'Moneycontrol',
    summary: 'Transactional outbox, Pub/Sub workers and live updates.',
    href: '/work/moneycontrol#community',
    ongoing: true,
  },
];
