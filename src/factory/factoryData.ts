export type SceneId = 1 | 2 | 3 | 4 | 5 | 6;

export interface StationPoint {
  id: string;
  stepNumber: number;
  dayRange: string;
  label: string;
  code: string;
  objective: string;
  actionSteps: string[];
  deliverable: string;
  owner: string;
  position: [number, number, number];
}

export interface FactorySceneConfig {
  id: SceneId;
  shortTitle: string;
  title: string;
  department: string;
  timeframe: string;
  summary: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  durationMs: number;
  stations: StationPoint[];
}

export interface ProposedKpiTarget {
  id: string;
  numericValue: number;
  suffix: string;
  unitLabel: string;
  title: string;
  detail: string;
}

export interface TimelineWeekItem {
  week: number;
  dayWindow: string;
  phase: 'Days 1-30' | 'Days 31-60' | 'Days 61-90';
  department: string;
  activity: string;
  steps: string[];
  deliverable: string;
  team: string;
}

export interface CatalogProductItem {
  id: 'leg' | 'bracket' | 'clip';
  name: string;
  application: string;
  cropStyle: {
    width: string;
    height: string;
    left: string;
    top: string;
  };
}

export const UPLOADED_INFOGRAPHIC_SRC =
  '/assets/aistudio/a_clean_modern_promotional_infographic_for_hardwa_613a8f04.png';

export const LOGO_CROP_STYLE = {
  width: '490%',
  height: '710%',
  left: '-36%',
  top: '-6%',
};

export const CATALOG_PRODUCTS: CatalogProductItem[] = [
  {
    id: 'leg',
    name: 'Adjustable Furniture Leg',
    application: 'Modular kitchen and cabinet leveling support',
    cropStyle: {
      width: '475%',
      height: '475%',
      left: '-12%',
      top: '-85%',
    },
  },
  {
    id: 'bracket',
    name: 'Plastic Furniture Fixing Bracket',
    application: 'Structural corner joining for wood cabinetry',
    cropStyle: {
      width: '455%',
      height: '455%',
      left: '-7%',
      top: '-196%',
    },
  },
  {
    id: 'clip',
    name: 'Nail Cable Clip',
    application: 'Masonry and wood electrical conduit fastening',
    cropStyle: {
      width: '455%',
      height: '455%',
      left: '-7%',
      top: '-306%',
    },
  },
];

export const FACTORY_SCENES: FactorySceneConfig[] = [
  {
    id: 1,
    shortTitle: '1 Opening',
    title: 'Factory Opening',
    department: 'Facility Activation',
    timeframe: 'Day 0 Launch',
    summary:
      'Industrial doors glide open as overhead lighting powers on sequentially, initiating conveyor movement across the conceptual 90-day growth factory.',
    cameraPos: [-35.5, 6.2, 8.8],
    cameraTarget: [-18.5, 3.6, 1.2],
    durationMs: 7500,
    stations: [],
  },
  {
    id: 2,
    shortTitle: '2 Production',
    title: 'Production Department',
    department: 'Digital Infrastructure Build',
    timeframe: 'Days 1–30',
    summary:
      'Molding lines produce furniture legs, fixing brackets, and cable clips while core digital foundations lock into place step by step along the first conveyor line.',
    cameraPos: [-15.2, 7.6, 14.8],
    cameraTarget: [-14.5, 2.5, 1.8],
    durationMs: 9500,
    stations: [
      {
        id: 's2-1',
        stepNumber: 1,
        dayRange: 'Days 1–6',
        code: 'P1',
        label: 'Website improvement',
        objective: 'Present Aggarwal Trading professionally to hardware shop owners and furniture buyers searching online.',
        actionSteps: [
          'Audit existing pages for clear wholesale positioning, product categories, and mobile readability.',
          'Add direct enquiry buttons and WhatsApp/phone contact access on every hardware product section.',
          'Highlight manufacturing reliability, bulk supply readiness, and core furniture/electrical lines.',
        ],
        deliverable: 'Updated B2B-ready product showcase pages with frictionless enquiry capture',
        owner: 'Digital Marketing Team',
        position: [-21.5, 4.35, 2.0],
      },
      {
        id: 's2-2',
        stepNumber: 2,
        dayRange: 'Days 7–12',
        code: 'P2',
        label: 'SEO optimisation',
        objective: 'Improve organic search discoverability when regional dealers search for plastic hardware suppliers.',
        actionSteps: [
          'Map buyer search phrases for adjustable furniture legs, corner fixing brackets, and nail cable clips.',
          'Optimise page titles, image alt descriptions, and regional wholesale metadata.',
          'Standardise Google Business Profile listings with accurate category tags and product photos.',
        ],
        deliverable: 'Search-optimised product pages and verified local business listing',
        owner: 'SEO & Content Team',
        position: [-18.0, 4.35, 2.0],
      },
      {
        id: 's2-3',
        stepNumber: 3,
        dayRange: 'Days 13–18',
        code: 'P3',
        label: 'Digital product catalogue',
        objective: 'Give wholesale buyers a clean, shareable specification sheet before quotation requests.',
        actionSteps: [
          'Photograph and label each core SKU clearly (dimensions, material grade, finish, pack sizes).',
          'Show real installation use-cases alongside close-up product imagery for dealer clarity.',
          'Package the catalogue as a lightweight mobile PDF ready to share via WhatsApp and email.',
        ],
        deliverable: 'Shareable PDF Digital Hardware Catalogue covering core product lines',
        owner: 'Catalog & Design Team',
        position: [-14.5, 4.35, 2.0],
      },
      {
        id: 's2-4',
        stepNumber: 4,
        dayRange: 'Days 19–24',
        code: 'P4',
        label: 'Customer database',
        objective: 'Centralise scattered dealer contacts into one structured wholesale directory.',
        actionSteps: [
          'Consolidate existing retail shop contacts, carpenter buyers, and past trade enquiries.',
          'Segment contacts by buyer type (hardware retailer, furniture workshop, electrical trader) and city.',
          'Record preferred product categories and historical order frequency without duplicating entries.',
        ],
        deliverable: 'Segmented B2B Customer & Dealer Directory',
        owner: 'Sales Operations Team',
        position: [-11.0, 4.35, 2.0],
      },
      {
        id: 's2-5',
        stepNumber: 5,
        dayRange: 'Days 25–30',
        code: 'P5',
        label: 'Lead tracking',
        objective: 'Ensure 100% of incoming enquiries are logged, assigned, and never lost between channels.',
        actionSteps: [
          'Create a unified enquiry tracker capturing source (website, WhatsApp, phone, trade referral).',
          'Assign clear status stages: New Enquiry, Qualified, Quotation Sent, Follow-Up, Closed.',
          'Set a proposed 24-business-hour acknowledgment workflow for every logged lead.',
        ],
        deliverable: 'Live Lead Tracking Sheet with stage definitions and response SLA rules',
        owner: 'Sales Operations Team',
        position: [-7.5, 4.35, 2.0],
      },
    ],
  },
  {
    id: 3,
    shortTitle: '3 QC Lab',
    title: 'Quality Control Department',
    department: 'Testing & Qualification',
    timeframe: 'Days 31–60',
    summary:
      'Finished hardware enters the electric-blue optical scanning gantry as wholesale messaging, product content, and enquiry pipelines undergo structured testing.',
    cameraPos: [1.6, 7.1, 14.2],
    cameraTarget: [1.6, 2.7, 1.8],
    durationMs: 9500,
    stations: [
      {
        id: 's3-1',
        stepNumber: 6,
        dayRange: 'Days 31–36',
        code: 'Q1',
        label: 'Wholesale messaging experiments',
        objective: 'Identify which B2B value messages resonate strongest with hardware dealers and furniture makers.',
        actionSteps: [
          'Test two messaging angles: durability/load precision vs. consistent wholesale margins and availability.',
          'Run structured outreach posts targeting furniture market shop owners and electrical wholesalers.',
          'Compare enquiry volume and reply quality across messaging variations each week.',
        ],
        deliverable: 'Tested wholesale messaging framework ranked by buyer engagement',
        owner: 'Growth Marketing Team',
        position: [-4.2, 4.45, 2.0],
      },
      {
        id: 's3-2',
        stepNumber: 7,
        dayRange: 'Days 37–42',
        code: 'Q2',
        label: 'Product content testing',
        objective: 'Use practical visual demonstrations to build immediate product confidence with trade buyers.',
        actionSteps: [
          'Produce short application demos showing height leveling legs, corner brackets, and nail cable clips in use.',
          'Publish educational posts as part of the proposed 24-post and 6-video 90-day content cadence.',
          'Measure which content formats (installation demos vs. spec graphics) trigger catalogue requests.',
        ],
        deliverable: 'Performance-tested library of product installation videos and graphics',
        owner: 'Content & Studio Team',
        position: [-1.3, 4.45, 2.0],
      },
      {
        id: 's3-3',
        stepNumber: 8,
        dayRange: 'Days 43–48',
        code: 'Q3',
        label: 'Business enquiry qualification',
        objective: 'Filter serious wholesale buyers quickly toward the proposed 60% qualified lead rate.',
        actionSteps: [
          'Define clear qualification questions: business type, required SKU mix, estimated batch size, and location.',
          'Separate bulk trade enquiries from single-unit retail requests during initial intake.',
          'Route qualified wholesale leads immediately to the quotation desk with complete specs.',
        ],
        deliverable: 'Standardised B2B Lead Qualification Checklist',
        owner: 'Inside Sales Team',
        position: [1.6, 4.45, 2.0],
      },
      {
        id: 's3-4',
        stepNumber: 9,
        dayRange: 'Days 49–54',
        code: 'Q4',
        label: 'Quotation management',
        objective: 'Send accurate, clear, and timely commercial quotes that make ordering effortless for buyers.',
        actionSteps: [
          'Build standardised quotation templates with MOQ tiers, carton quantities, and dispatch timelines.',
          'Attach the digital product specification sheet alongside each price quote for clarity.',
          'Track quote turnaround timestamps to uphold the proposed 24-business-hour response target.',
        ],
        deliverable: 'Standardised Wholesale Quotation Template & Turnaround Log',
        owner: 'Sales Desk & Management',
        position: [4.5, 4.45, 2.0],
      },
      {
        id: 's3-5',
        stepNumber: 10,
        dayRange: 'Days 55–60',
        code: 'Q5',
        label: 'Customer follow-ups',
        objective: 'Prevent quoted enquiries from stalling by enforcing structured post-quote check-ins.',
        actionSteps: [
          'Schedule systematic follow-up touches at 48 hours and 7 days after sending every quotation.',
          'Address buyer questions on sample kits, packaging sizes, or delivery scheduling.',
          'Log buyer objections or feedback in the tracker to refine commercial terms.',
        ],
        deliverable: '48-Hour & 7-Day Structured Follow-Up Cadence',
        owner: 'Inside Sales Team',
        position: [7.4, 4.45, 2.0],
      },
    ],
  },
  {
    id: 4,
    shortTitle: '4 Dispatch',
    title: 'Packaging and Dispatch',
    department: 'Conversion & Retention Scale',
    timeframe: 'Days 61–90',
    summary:
      'Articulated robotic arms pack verified hardware onto warehouse racks and load the dispatch truck as commercial conversion and repeat-order systems scale.',
    cameraPos: [18.5, 8.2, 16.0],
    cameraTarget: [18.5, 2.7, 1.8],
    durationMs: 9500,
    stations: [
      {
        id: 's4-1',
        stepNumber: 11,
        dayRange: 'Days 61–66',
        code: 'D1',
        label: 'Marketing optimisation',
        objective: 'Reallocate effort toward the channels and product themes producing qualified wholesale leads.',
        actionSteps: [
          'Review Days 1–60 analytics across search, social content, and direct catalogue shares.',
          'Double down on the highest-converting hardware content formats and drop low-intent topics.',
          'Refine targeting toward priority furniture and hardware wholesale clusters.',
        ],
        deliverable: 'Mid-Cycle Channel Optimisation Brief',
        owner: 'Growth Marketing Team',
        position: [10.8, 4.45, 2.0],
      },
      {
        id: 's4-2',
        stepNumber: 12,
        dayRange: 'Days 67–72',
        code: 'D2',
        label: 'Quotation conversion tracking',
        objective: 'Monitor how effectively qualified enquiries and sent quotes convert into confirmed orders.',
        actionSteps: [
          'Measure quote-to-order ratios segmented by product line (legs, brackets, cable clips).',
          'Identify bottlenecks between quotation delivery and purchase confirmation.',
          'Equip sales staff with clear product comparison notes to resolve buyer hesitation.',
        ],
        deliverable: 'Category-Wise Quotation Conversion Tracker',
        owner: 'Sales Operations Team',
        position: [14.0, 4.45, 2.0],
      },
      {
        id: 's4-3',
        stepNumber: 13,
        dayRange: 'Days 73–78',
        code: 'D3',
        label: 'Customer relationship management',
        objective: 'Build long-term wholesale trust after initial dispatch through proactive account care.',
        actionSteps: [
          'Conduct post-delivery check-ins confirming carton condition, fitment accuracy, and dealer satisfaction.',
          'Maintain clean account profiles noting preferred pack sizes and replenishment intervals.',
          'Provide dealers with branded product flyers to support their shop-floor sell-through.',
        ],
        deliverable: 'Active Dealer Relationship Cadence & Account Profiles',
        owner: 'Account Management Team',
        position: [17.2, 4.45, 2.0],
      },
      {
        id: 's4-4',
        stepNumber: 14,
        dayRange: 'Days 79–84',
        code: 'D4',
        label: 'Repeat-order opportunities',
        objective: 'Expand basket size across existing accounts through thoughtful cross-category outreach.',
        actionSteps: [
          'Identify furniture leg buyers who do not yet stock plastic fixing brackets or nail cable clips.',
          'Send timely reorder reminders aligned with typical dealer inventory restock cycles.',
          'Introduce bundled trial cartons so active dealers can test complementary SKUs easily.',
        ],
        deliverable: 'Cross-Category Restock & Reorder Outreach List',
        owner: 'Wholesale Sales Team',
        position: [20.5, 4.45, 2.0],
      },
      {
        id: 's4-5',
        stepNumber: 15,
        dayRange: 'Days 85–90',
        code: 'D5',
        label: 'Performance evaluation',
        objective: 'Review the complete 90-day cycle against proposed targets and plan the next quarter.',
        actionSteps: [
          'Compile 13 weekly review logs covering content output, lead tracking coverage, and response times.',
          'Evaluate achieved conversion quality and dealer feedback across all three product categories.',
          'Document SOPs and priority actions for Quarter 2 expansion.',
        ],
        deliverable: '90-Day Growth Review Report & Next-Quarter Action Plan',
        owner: 'Leadership & Strategy Team',
        position: [24.2, 4.45, 2.0],
      },
    ],
  },
  {
    id: 5,
    shortTitle: '5 Control',
    title: 'Factory Control Room',
    department: 'Telemetry & 13-Week Governance',
    timeframe: '90-Day Oversight',
    summary:
      'Central operations telemetry monitors proposed 90-day output targets and coordinates weekly execution across digital, sales, and management teams.',
    cameraPos: [1.5, 6.4, -1.6],
    cameraTarget: [1.5, 3.2, -11.5],
    durationMs: 11000,
    stations: [],
  },
  {
    id: 6,
    shortTitle: '6 Reveal',
    title: 'The Complete Growth Factory',
    department: 'Unified 90-Day System',
    timeframe: 'BUILD. TEST. GROW.',
    summary:
      'All departments operate on one continuous production line connecting digital discovery, wholesale qualification, and sustained trade relationships.',
    cameraPos: [-22.5, 19.5, 32.0],
    cameraTarget: [1.2, 2.4, 0.5],
    durationMs: 9500,
    stations: [],
  },
];

export const PROPOSED_KPI_TARGETS: ProposedKpiTarget[] = [
  {
    id: 'social-posts',
    numericValue: 24,
    suffix: '',
    unitLabel: 'Posts',
    title: 'Social Media Posts',
    detail: 'Proposed B2B educational hardware posts over 90 days',
  },
  {
    id: 'product-videos',
    numericValue: 6,
    suffix: '',
    unitLabel: 'Videos',
    title: 'Product Application Videos',
    detail: 'Proposed practical installation demos for furniture & cable hardware',
  },
  {
    id: 'qualified-lead-rate',
    numericValue: 60,
    suffix: '%',
    unitLabel: 'Rate',
    title: 'Qualified Lead Rate',
    detail: 'Proposed share of incoming wholesale enquiries meeting B2B criteria',
  },
  {
    id: 'lead-tracking',
    numericValue: 100,
    suffix: '%',
    unitLabel: 'Coverage',
    title: 'Lead Tracking',
    detail: 'Proposed full logging of wholesale enquiries in structured database',
  },
  {
    id: 'response-target',
    numericValue: 24,
    suffix: 'h',
    unitLabel: 'Business Hours',
    title: 'Enquiry Response Target',
    detail: 'Proposed turnaround time for initial B2B quotation acknowledgment',
  },
  {
    id: 'weekly-reviews',
    numericValue: 13,
    suffix: '',
    unitLabel: 'Reviews',
    title: 'Weekly Performance Reviews',
    detail: 'Proposed structured governance checkpoints across the 90-day cycle',
  },
];

export const EXECUTION_TIMELINE_13_WEEKS: TimelineWeekItem[] = [
  {
    week: 1,
    dayWindow: 'Days 1–7',
    phase: 'Days 1-30',
    department: 'Production',
    activity: 'Website audit, product photography alignment, and core page structure improvement',
    steps: [
      'Review current site layout, mobile speed, and product clarity.',
      'Upload clean product photos with direct wholesale enquiry actions.',
    ],
    deliverable: 'Updated B2B website structure',
    team: 'Digital Marketing Team',
  },
  {
    week: 2,
    dayWindow: 'Days 8–14',
    phase: 'Days 1-30',
    department: 'Production',
    activity: 'Technical and local SEO optimisation for wholesale hardware search terms',
    steps: [
      'Implement keyword-aligned headings for legs, brackets, and cable clips.',
      'Verify and enrich local business profile details for trade searchers.',
    ],
    deliverable: 'SEO-ready product pages & business profile',
    team: 'SEO & Content Team',
  },
  {
    week: 3,
    dayWindow: 'Days 15–21',
    phase: 'Days 1-30',
    department: 'Production',
    activity: 'Digital product catalogue assembly for legs, brackets, and cable clips',
    steps: [
      'Compile dimensions, material specs, and real application visuals.',
      'Export mobile-friendly PDF catalogue for instant WhatsApp sharing.',
    ],
    deliverable: 'Shareable Digital Product Catalogue',
    team: 'Catalog & Design Team',
  },
  {
    week: 4,
    dayWindow: 'Days 22–30',
    phase: 'Days 1-30',
    department: 'Production',
    activity: 'Structured B2B customer database and lead tracking sheet activation',
    steps: [
      'Consolidate and segment dealer, carpenter, and retailer contacts.',
      'Launch unified enquiry tracker with status stages and 24h SLA.',
    ],
    deliverable: 'Segmented Customer Database & Lead Tracker',
    team: 'Sales Operations Team',
  },
  {
    week: 5,
    dayWindow: 'Days 31–37',
    phase: 'Days 31-60',
    department: 'Quality Control',
    activity: 'Wholesale messaging experiments tailored to hardware dealers and carpenters',
    steps: [
      'Test product durability messaging vs. bulk supply reliability angles.',
      'Publish first wave of B2B social posts and measure dealer replies.',
    ],
    deliverable: 'Validated B2B messaging angles',
    team: 'Growth Marketing Team',
  },
  {
    week: 6,
    dayWindow: 'Days 38–44',
    phase: 'Days 31-60',
    department: 'Quality Control',
    activity: 'Product application video shoot and content format engagement testing',
    steps: [
      'Film practical installation clips for legs, fixing brackets, and cable clips.',
      'Compare enquiry pull across demo videos vs. static spec posts.',
    ],
    deliverable: 'Product demo video library',
    team: 'Content & Studio Team',
  },
  {
    week: 7,
    dayWindow: 'Days 45–51',
    phase: 'Days 31-60',
    department: 'Quality Control',
    activity: 'Business enquiry qualification criteria rollout and 24-hour response protocol',
    steps: [
      'Screen incoming leads by buyer category, order quantity, and location.',
      'Route qualified wholesale enquiries directly to quotation desk.',
    ],
    deliverable: 'Lead Qualification SOP',
    team: 'Inside Sales Team',
  },
  {
    week: 8,
    dayWindow: 'Days 52–60',
    phase: 'Days 31-60',
    department: 'Quality Control',
    activity: 'Standardised quotation management templates and structured 48-hour follow-ups',
    steps: [
      'Issue standardised MOQ and carton-tiered commercial quotes.',
      'Run scheduled 48-hour and 7-day follow-up calls on open quotes.',
    ],
    deliverable: 'Quotation Template & Follow-Up Cadence',
    team: 'Sales Desk & Management',
  },
  {
    week: 9,
    dayWindow: 'Days 61–67',
    phase: 'Days 61-90',
    department: 'Dispatch',
    activity: 'Mid-cycle marketing channel optimisation focusing on highest-intent enquiries',
    steps: [
      'Audit Days 1–60 enquiry quality by channel and product category.',
      'Shift weekly content focus to best-performing buyer segments.',
    ],
    deliverable: 'Channel Optimisation Report',
    team: 'Growth Marketing Team',
  },
  {
    week: 10,
    dayWindow: 'Days 68–74',
    phase: 'Days 61-90',
    department: 'Dispatch',
    activity: 'Quotation conversion tracking across dealer regions and product categories',
    steps: [
      'Track quote-to-order progress separately for legs, brackets, and clips.',
      'Address pricing, MOQ, or dispatch clarity gaps blocking deal closure.',
    ],
    deliverable: 'Category Conversion Dashboard Log',
    team: 'Sales Operations Team',
  },
  {
    week: 11,
    dayWindow: 'Days 75–81',
    phase: 'Days 61-90',
    department: 'Dispatch',
    activity: 'Customer relationship management cadence for active hardware retail accounts',
    steps: [
      'Complete post-delivery satisfaction check-ins with fulfilled buyers.',
      'Update account notes with restock schedules and category preferences.',
    ],
    deliverable: 'Active Account Care Records',
    team: 'Account Management Team',
  },
  {
    week: 12,
    dayWindow: 'Days 82–86',
    phase: 'Days 61-90',
    department: 'Dispatch',
    activity: 'Repeat-order opportunity outreach across cross-category hardware buyers',
    steps: [
      'Pitch complementary SKUs to single-category repeat dealers.',
      'Trigger timely restock reminders prior to dealer inventory depletion.',
    ],
    deliverable: 'Cross-Category Reorder Pipeline',
    team: 'Wholesale Sales Team',
  },
  {
    week: 13,
    dayWindow: 'Days 87–90',
    phase: 'Days 61-90',
    department: 'Control Room',
    activity: '90-day performance evaluation against proposed targets and next-quarter roadmap',
    steps: [
      'Review all 13 weekly checkpoint logs against proposed KPI benchmarks.',
      'Document winning playbooks and set Quarter 2 wholesale expansion goals.',
    ],
    deliverable: '90-Day Final Evaluation & Q2 Plan',
    team: 'Leadership & Strategy Team',
  },
];
