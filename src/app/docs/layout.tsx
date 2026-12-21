import { source } from "@/lib/source";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { baseOptions } from "@/lib/layout.shared";
import type * as PageTree from "fumadocs-core/page-tree";
import { Footer } from "@/components/Footer";

export default function Layout({ children }: LayoutProps<"/docs">) {
  const pageTree: PageTree.Root = {
    name: "Docs",
    children: [
      {
        type: "separator",
        name: "Introduction",
      },
      {
        type: "page",
        name: "Getting Started",
        url: "/docs/getting-started",
      },
      {
        type: "separator",
        name: "Simple",
      },
      {
        type: "folder",
        name: "Finance",
        children: [
          {
            type: "page",
            name: "Finance Accounts Payable",
            url: "/docs/finance/finance-accounts-payable-card",
          },
          {
            type: "page",
            name: "Finance Aging Receivables",
            url: "/docs/finance/finance-aging-receivables-card",
          },
          {
            type: "page",
            name: "Finance Asset Allocation Drift",
            url: "/docs/finance/finance-asset-allocation-drift-card",
          },
          {
            type: "page",
            name: "Finance Audit Log",
            url: "/docs/finance/finance-audit-log-card",
          },
          {
            type: "page",
            name: "Finance Budget vs Actual",
            url: "/docs/finance/finance-budget-vs-actual-card",
          },
          {
            type: "page",
            name: "Finance Burn Rate",
            url: "/docs/finance/finance-burn-rate",
          },
          {
            type: "page",
            name: "Finance CAC",
            url: "/docs/finance/finance-cac-card",
          },
          {
            type: "page",
            name: "Finance Cap Table",
            url: "/docs/finance/finance-cap-table-card",
          },
          {
            type: "page",
            name: "Finance Cash Flow",
            url: "/docs/finance/finance-cash-flow-card",
          },
          {
            type: "page",
            name: "Finance Churn Rate",
            url: "/docs/finance/finance-churn-rate-card",
          },
          {
            type: "page",
            name: "Finance Commodities",
            url: "/docs/finance/finance-commodities-card",
          },
          {
            type: "page",
            name: "Finance Compliance Status",
            url: "/docs/finance/finance-compliance-status-card",
          },
          {
            type: "page",
            name: "Finance Credit Score",
            url: "/docs/finance/finance-credit-score-card",
          },
          {
            type: "page",
            name: "Finance Debt to Equity",
            url: "/docs/finance/finance-debt-equity-card",
          },
          {
            type: "page",
            name: "Finance Dividend Calendar",
            url: "/docs/finance/finance-dividend-calendar-card",
          },
          {
            type: "page",
            name: "Finance EBITDA",
            url: "/docs/finance/finance-ebitda-card",
          },
          {
            type: "page",
            name: "Finance ESG Score",
            url: "/docs/finance/finance-esg-score-card",
          },
          {
            type: "page",
            name: "Finance ESOP Vesting",
            url: "/docs/finance/finance-esop-vesting-card",
          },
          {
            type: "page",
            name: "Finance Expense Breakdown",
            url: "/docs/finance/finance-expense-breakdown-card",
          },
          {
            type: "page",
            name: "Finance Forex",
            url: "/docs/finance/finance-forex-card",
          },
          {
            type: "page",
            name: "Finance Fraud Alerts",
            url: "/docs/finance/finance-fraud-alerts-card",
          },
          {
            type: "page",
            name: "Finance FX Exposure",
            url: "/docs/finance/finance-fx-exposure-card",
          },
          {
            type: "page",
            name: "Finance Gross Profit",
            url: "/docs/finance/finance-gross-profit-card",
          },
          {
            type: "page",
            name: "Finance Income Analytics",
            url: "/docs/finance/finance-income-analytics-card",
          },
          {
            type: "page",
            name: "Finance Interest Coverage",
            url: "/docs/finance/finance-interest-coverage-card",
          },
          {
            type: "page",
            name: "Finance Inventory Turnover",
            url: "/docs/finance/finance-inventory-turnover-card",
          },
          {
            type: "page",
            name: "Finance Investment",
            url: "/docs/finance/finance-investment-card",
          },
          {
            type: "page",
            name: "Finance Loan",
            url: "/docs/finance/finance-loan-card",
          },
          {
            type: "page",
            name: "Finance LTV",
            url: "/docs/finance/finance-ltv-card",
          },
          {
            type: "page",
            name: "Finance MRR",
            url: "/docs/finance/finance-mrr-card",
          },
          {
            type: "page",
            name: "Finance Net Income",
            url: "/docs/finance/finance-net-income-card",
          },
          {
            type: "page",
            name: "Finance News Feed",
            url: "/docs/finance/finance-news-feed-card",
          },
          {
            type: "page",
            name: "Finance Operating Margin",
            url: "/docs/finance/finance-operating-margin-card",
          },
          {
            type: "page",
            name: "Finance Payroll Summary",
            url: "/docs/finance/finance-payroll-summary-card",
          },
          {
            type: "page",
            name: "Finance Peer Comparison",
            url: "/docs/finance/finance-peer-comparison-card",
          },
          {
            type: "page",
            name: "Finance Portfolio",
            url: "/docs/finance/finance-portfolio-card",
          },
          {
            type: "page",
            name: "Finance Quick Ratio",
            url: "/docs/finance/finance-quick-ratio-card",
          },
          {
            type: "page",
            name: "Finance Revenue Streams",
            url: "/docs/finance/finance-revenue-streams-card",
          },
          {
            type: "page",
            name: "Finance Risk Heatmap",
            url: "/docs/finance/finance-risk-heatmap-card",
          },
          {
            type: "page",
            name: "Finance ROA",
            url: "/docs/finance/finance-roa-card",
          },
          {
            type: "page",
            name: "Finance ROE",
            url: "/docs/finance/finance-roe-card",
          },
          {
            type: "page",
            name: "Finance Savings Goal",
            url: "/docs/finance/finance-savings-goal-card",
          },
          {
            type: "page",
            name: "Finance Security",
            url: "/docs/finance/finance-security-card",
          },
          {
            type: "page",
            name: "Finance Stock Watchlist",
            url: "/docs/finance/finance-stock-watchlist-card",
          },
          {
            type: "page",
            name: "Finance Subscriptions",
            url: "/docs/finance/finance-subscriptions-card",
          },
          {
            type: "page",
            name: "Finance Tax Estimation",
            url: "/docs/finance/finance-tax-estimation-card",
          },
          {
            type: "page",
            name: "Finance Transactions",
            url: "/docs/finance/finance-transactions-card",
          },
          {
            type: "page",
            name: "Finance Treasury Yield",
            url: "/docs/finance/finance-treasury-yield-card",
          },
          {
            type: "page",
            name: "Finance Vendor Payments",
            url: "/docs/finance/finance-vendor-payments-card",
          },
          {
            type: "page",
            name: "Finance Working Capital",
            url: "/docs/finance/finance-working-capital-card",
          },
        ],
      },
      {
        type: "folder",
        name: "AI/ML",
        children: [
          {
            type: "page",
            name: "Active Model",
            url: "/docs/ai-ml/active-model-card",
          },
          {
            type: "page",
            name: "Algorithm Status",
            url: "/docs/ai-ml/algorithm-status-card",
          },
          {
            type: "page",
            name: "API Volume",
            url: "/docs/ai-ml/api-volume-card",
          },
          {
            type: "page",
            name: "Audit Trail",
            url: "/docs/ai-ml/audit-trail-card",
          },
          {
            type: "page",
            name: "Confusion Matrix",
            url: "/docs/ai-ml/confusion-matrix-card",
          },
          {
            type: "page",
            name: "Data Drift",
            url: "/docs/ai-ml/data-drift-card",
          },
          {
            type: "page",
            name: "Data Quality",
            url: "/docs/ai-ml/data-quality-card",
          },
          {
            type: "page",
            name: "Dataset Version",
            url: "/docs/ai-ml/dataset-version-card",
          },
          {
            type: "page",
            name: "Deployment Status",
            url: "/docs/ai-ml/deployment-status-card",
          },
          {
            type: "page",
            name: "Error Log",
            url: "/docs/ai-ml/error-log-card",
          },
          {
            type: "page",
            name: "Experiment Tracker",
            url: "/docs/ai-ml/experiment-tracker-card",
          },
          {
            type: "page",
            name: "Feature Importance",
            url: "/docs/ai-ml/feature-importance-card",
          },
          {
            type: "page",
            name: "Ground Truth",
            url: "/docs/ai-ml/ground-truth-card",
          },
          {
            type: "page",
            name: "Hardware Utilization",
            url: "/docs/ai-ml/hardware-util-card",
          },
          {
            type: "page",
            name: "Hyperparameter",
            url: "/docs/ai-ml/hyperparameter-card",
          },
          {
            type: "page",
            name: "Inference Feed",
            url: "/docs/ai-ml/inference-feed-card",
          },
          {
            type: "page",
            name: "Inference Latency",
            url: "/docs/ai-ml/inference-latency-card",
          },
          {
            type: "page",
            name: "Model Accuracy",
            url: "/docs/ai-ml/model-accuracy-card",
          },
          {
            type: "page",
            name: "Prediction Distribution",
            url: "/docs/ai-ml/prediction-dist-card",
          },
          {
            type: "page",
            name: "Retraining Schedule",
            url: "/docs/ai-ml/retraining-schedule-card",
          },
          {
            type: "page",
            name: "Retry Count",
            url: "/docs/ai-ml/retry-count-card",
          },
          {
            type: "page",
            name: "ROC AUC",
            url: "/docs/ai-ml/roc-auc-card",
          },
          {
            type: "page",
            name: "Sensitivity",
            url: "/docs/ai-ml/sensitivity-card",
          },
          {
            type: "page",
            name: "Training Progress",
            url: "/docs/ai-ml/training-progress-card",
          },
          {
            type: "page",
            name: "Validation Score",
            url: "/docs/ai-ml/validation-score-card",
          },
        ],
      },
      {
        type: "folder",
        name: "Education",
        children: [
          {
            type: "page",
            name: "Admissions Pipeline",
            url: "/docs/education/admissions-pipeline-card",
          },
          {
            type: "page",
            name: "Alumni Donations",
            url: "/docs/education/alumni-donations-card",
          },
          {
            type: "page",
            name: "Announcement",
            url: "/docs/education/announcement-card",
          },
          {
            type: "page",
            name: "At Risk Students",
            url: "/docs/education/at-risk-students-card",
          },
          {
            type: "page",
            name: "Attendance Tracker",
            url: "/docs/education/attendance-tracker-card",
          },
          {
            type: "page",
            name: "Budget Utilization",
            url: "/docs/education/budget-utilization-card",
          },
          {
            type: "page",
            name: "Cafeteria Stats",
            url: "/docs/education/cafeteria-stats-card",
          },
          {
            type: "page",
            name: "Class Average",
            url: "/docs/education/class-average-card",
          },
          {
            type: "page",
            name: "Class Participation",
            url: "/docs/education/class-participation-card",
          },
          {
            type: "page",
            name: "Class Supplies",
            url: "/docs/education/class-supplies-card",
          },
          {
            type: "page",
            name: "Course Progress",
            url: "/docs/education/course-progress-card",
          },
          {
            type: "page",
            name: "Curriculum Progress",
            url: "/docs/education/curriculum-progress-card",
          },
          {
            type: "page",
            name: "Discipline Record",
            url: "/docs/education/discipline-record-card",
          },
          {
            type: "page",
            name: "Dorm Occupancy",
            url: "/docs/education/dorm-occupancy-card",
          },
          {
            type: "page",
            name: "Enrollment Stats",
            url: "/docs/education/enrollment-stats-card",
          },
          {
            type: "page",
            name: "Exam Analysis",
            url: "/docs/education/exam-analysis-card",
          },
          {
            type: "page",
            name: "Extra Curricular",
            url: "/docs/education/extra-curricular-card",
          },
          {
            type: "page",
            name: "Facility Status",
            url: "/docs/education/facility-status-card",
          },
          {
            type: "page",
            name: "Grade Overview",
            url: "/docs/education/grade-overview-card",
          },
          {
            type: "page",
            name: "Grading Queue",
            url: "/docs/education/grading-queue-card",
          },
          {
            type: "page",
            name: "Graduation Rate",
            url: "/docs/education/graduation-rate-card",
          },
          {
            type: "page",
            name: "Homework Status",
            url: "/docs/education/homework-status-card",
          },
          {
            type: "page",
            name: "IT System Status",
            url: "/docs/education/it-system-status-card",
          },
          {
            type: "page",
            name: "Lesson Completion",
            url: "/docs/education/lesson-completion-card",
          },
          {
            type: "page",
            name: "Lesson Plan",
            url: "/docs/education/lesson-plan-card",
          },
          {
            type: "page",
            name: "Library Due Date",
            url: "/docs/education/library-due-date-card",
          },
          {
            type: "page",
            name: "Library Stats",
            url: "/docs/education/library-stats-card",
          },
          {
            type: "page",
            name: "Online Class Status",
            url: "/docs/education/online-class-status-card",
          },
          {
            type: "page",
            name: "Parent Communication",
            url: "/docs/education/parent-comm-card",
          },
          {
            type: "page",
            name: "Parent Meeting",
            url: "/docs/education/parent-meeting-card",
          },
          {
            type: "page",
            name: "Peer Review",
            url: "/docs/education/peer-review-card",
          },
          {
            type: "page",
            name: "Professional Development",
            url: "/docs/education/professional-dev-card",
          },
          {
            type: "page",
            name: "Project Submission",
            url: "/docs/education/project-submission-card",
          },
          {
            type: "page",
            name: "Quiz Result",
            url: "/docs/education/quiz-result-card",
          },
        ],
      },
      {
        type: "folder",
        name: "Medical",
        children: [
          {
            type: "page",
            name: "Ambulance Status",
            url: "/docs/medical/ambulance-status-card",
          },
          {
            type: "page",
            name: "Bed Occupancy",
            url: "/docs/medical/bed-occupancy-card",
          },
          {
            type: "page",
            name: "Bed Turnover",
            url: "/docs/medical/bed-turnover-card",
          },
          {
            type: "page",
            name: "Blood Bank Inventory",
            url: "/docs/medical/blood-bank-inventory-card",
          },
          {
            type: "page",
            name: "Chronic Care",
            url: "/docs/medical/chronic-care-card",
          },
          {
            type: "page",
            name: "Clinical Trials",
            url: "/docs/medical/clinical-trials-card",
          },
          {
            type: "page",
            name: "Coding Accuracy",
            url: "/docs/medical/coding-accuracy-card",
          },
          {
            type: "page",
            name: "Cost Per Case",
            url: "/docs/medical/cost-per-case-card",
          },
          {
            type: "page",
            name: "Dialysis Center",
            url: "/docs/medical/dialysis-center-card",
          },
          {
            type: "page",
            name: "Dietary Orders",
            url: "/docs/medical/dietary-orders-card",
          },
          {
            type: "page",
            name: "Discharge Planning",
            url: "/docs/medical/discharge-planning-card",
          },
          {
            type: "page",
            name: "Emergency Department",
            url: "/docs/medical/emergency-dept-card",
          },
          {
            type: "page",
            name: "Equipment Maintenance",
            url: "/docs/medical/equipment-maintenance-card",
          },
          {
            type: "page",
            name: "Fall Risk",
            url: "/docs/medical/fall-risk-card",
          },
          {
            type: "page",
            name: "Genetic Testing",
            url: "/docs/medical/genetic-testing-card",
          },
          {
            type: "page",
            name: "Imaging Status",
            url: "/docs/medical/imaging-status-card",
          },
          {
            type: "page",
            name: "Infection Control",
            url: "/docs/medical/infection-control-card",
          },
          {
            type: "page",
            name: "Insurance Denials",
            url: "/docs/medical/insurance-denials-card",
          },
          {
            type: "page",
            name: "Insurance Verification",
            url: "/docs/medical/insurance-verification-card",
          },
          {
            type: "page",
            name: "Lab Results",
            url: "/docs/medical/lab-results-card",
          },
          {
            type: "page",
            name: "Length of Stay",
            url: "/docs/medical/length-of-stay-card",
          },
          {
            type: "page",
            name: "Maternity Ward",
            url: "/docs/medical/maternity-ward-card",
          },
          {
            type: "page",
            name: "Medical Alerts",
            url: "/docs/medical/medical-alerts-card",
          },
          {
            type: "page",
            name: "Medication Error",
            url: "/docs/medical/medication-error-card",
          },
          {
            type: "page",
            name: "Medication Schedule",
            url: "/docs/medical/medication-schedule-card",
          },
          {
            type: "page",
            name: "Mental Health",
            url: "/docs/medical/mental-health-card",
          },
          {
            type: "page",
            name: "No Show Rate",
            url: "/docs/medical/no-show-rate-card",
          },
          {
            type: "page",
            name: "Oncology Infusion",
            url: "/docs/medical/oncology-infusion-card",
          },
          {
            type: "page",
            name: "Organ Transplant",
            url: "/docs/medical/organ-transplant-card",
          },
          {
            type: "page",
            name: "Pain Management",
            url: "/docs/medical/pain-management-card",
          },
          {
            type: "page",
            name: "Palliative Care",
            url: "/docs/medical/palliative-care-card",
          },
          {
            type: "page",
            name: "Pathology Turnaround",
            url: "/docs/medical/pathology-turnaround-card",
          },
          {
            type: "page",
            name: "Patient Admissions",
            url: "/docs/medical/patient-admissions-card",
          },
          {
            type: "page",
            name: "Patient Satisfaction",
            url: "/docs/medical/patient-satisfaction-card",
          },
          {
            type: "page",
            name: "Physical Therapy",
            url: "/docs/medical/physical-therapy-card",
          },
          {
            type: "page",
            name: "Provider Productivity",
            url: "/docs/medical/provider-productivity-card",
          },
          {
            type: "page",
            name: "Readmission Rate",
            url: "/docs/medical/readmission-rate-card",
          },
          {
            type: "page",
            name: "Referral Tracker",
            url: "/docs/medical/referral-tracker-card",
          },
          {
            type: "page",
            name: "Remote Monitoring",
            url: "/docs/medical/remote-monitoring-card",
          },
          {
            type: "page",
            name: "Revenue Billing",
            url: "/docs/medical/revenue-billing-card",
          },
          {
            type: "page",
            name: "Sepsis Protocol",
            url: "/docs/medical/sepsis-protocol-card",
          },
          {
            type: "page",
            name: "Social Work",
            url: "/docs/medical/social-work-card",
          },
          {
            type: "page",
            name: "Staff Availability",
            url: "/docs/medical/staff-availability-card",
          },
          {
            type: "page",
            name: "Supply Chain",
            url: "/docs/medical/supply-chain-card",
          },
          {
            type: "page",
            name: "Surgical Outcome",
            url: "/docs/medical/surgical-outcome-card",
          },
          {
            type: "page",
            name: "Telemedicine Queue",
            url: "/docs/medical/telemedicine-queue-card",
          },
          {
            type: "page",
            name: "Upcoming Appointments",
            url: "/docs/medical/upcoming-appointments-card",
          },
          {
            type: "page",
            name: "Vaccination Rate",
            url: "/docs/medical/vaccination-rate-card",
          },
          {
            type: "page",
            name: "Vital Signs",
            url: "/docs/medical/vital-signs-card",
          },
          {
            type: "page",
            name: "Waitlist Capacity",
            url: "/docs/medical/waitlist-capacity-card",
          },
        ],
      },
      {
        type: "folder",
        name: "E-Commerce",
        children: [
          { type: "page", name: "Daily Sales", url: "/docs/e-commerce/daily-sales-card" },
          { type: "page", name: "Revenue Analytics", url: "/docs/e-commerce/revenue-analytics-card" },
          { type: "page", name: "Average Order Value", url: "/docs/e-commerce/average-order-value-card" },
          { type: "page", name: "Sales Funnel", url: "/docs/e-commerce/sales-funnel-card" },
          { type: "page", name: "Top Products", url: "/docs/e-commerce/top-products-card" },
          { type: "page", name: "Revenue Forecast", url: "/docs/e-commerce/revenue-forecast-card" },
          { type: "page", name: "Discount Impact", url: "/docs/e-commerce/discount-impact-card" },
          { type: "page", name: "Sales by Region", url: "/docs/e-commerce/sales-by-region-card" },
          { type: "page", name: "Payment Methods", url: "/docs/e-commerce/payment-methods-card" },
          { type: "page", name: "Refund Rate", url: "/docs/e-commerce/refund-rate-card" },
          { type: "page", name: "Stock Levels", url: "/docs/e-commerce/stock-levels-card" },
          { type: "page", name: "Low Stock Alerts", url: "/docs/e-commerce/low-stock-alerts-card" },
          { type: "page", name: "Product Performance", url: "/docs/e-commerce/product-performance-card" },
          { type: "page", name: "Inventory Turnover", url: "/docs/e-commerce/inventory-turnover-card" },
          { type: "page", name: "Supplier Status", url: "/docs/e-commerce/supplier-status-card" },
          { type: "page", name: "Warehouse Capacity", url: "/docs/e-commerce/warehouse-capacity-card" },
          { type: "page", name: "SKU Analytics", url: "/docs/e-commerce/sku-analytics-card" },
          { type: "page", name: "Backorder Status", url: "/docs/e-commerce/backorder-status-card" },
          { type: "page", name: "Product Categories", url: "/docs/e-commerce/product-categories-card" },
          { type: "page", name: "Inventory Value", url: "/docs/e-commerce/inventory-value-card" },
          { type: "page", name: "Customer Acquisition", url: "/docs/e-commerce/customer-acquisition-card" },
          { type: "page", name: "Customer Lifetime Value", url: "/docs/e-commerce/customer-lifetime-value-card" },
          { type: "page", name: "Active Users", url: "/docs/e-commerce/active-users-card" },
          { type: "page", name: "Customer Retention", url: "/docs/e-commerce/customer-retention-card" },
          { type: "page", name: "Cart Abandonment", url: "/docs/e-commerce/cart-abandonment-card" },
          { type: "page", name: "Email Campaign", url: "/docs/e-commerce/email-campaign-card" },
          { type: "page", name: "Social Media Traffic", url: "/docs/e-commerce/social-media-traffic-card" },
          { type: "page", name: "Customer Segments", url: "/docs/e-commerce/customer-segments-card" },
          { type: "page", name: "Loyalty Program", url: "/docs/e-commerce/loyalty-program-card" },
          { type: "page", name: "Review Ratings", url: "/docs/e-commerce/review-ratings-card" },
          { type: "page", name: "Order Processing", url: "/docs/e-commerce/order-processing-card" },
          { type: "page", name: "Shipping Status", url: "/docs/e-commerce/shipping-status-card" },
          { type: "page", name: "Fulfillment Speed", url: "/docs/e-commerce/fulfillment-speed-card" },
          { type: "page", name: "Carrier Performance", url: "/docs/e-commerce/carrier-performance-card" },
          { type: "page", name: "Return Processing", url: "/docs/e-commerce/return-processing-card" },
          { type: "page", name: "Order Accuracy", url: "/docs/e-commerce/order-accuracy-card" },
          { type: "page", name: "Delivery Time", url: "/docs/e-commerce/delivery-time-card" },
          { type: "page", name: "Packaging Costs", url: "/docs/e-commerce/packaging-costs-card" },
          { type: "page", name: "Warehouse Productivity", url: "/docs/e-commerce/warehouse-productivity-card" },
          { type: "page", name: "Order Volume", url: "/docs/e-commerce/order-volume-card" },
          { type: "page", name: "Conversion Rate", url: "/docs/e-commerce/conversion-rate-card" },
          { type: "page", name: "Traffic Sources", url: "/docs/e-commerce/traffic-sources-card" },
          { type: "page", name: "Bounce Rate", url: "/docs/e-commerce/bounce-rate-card" },
          { type: "page", name: "Session Duration", url: "/docs/e-commerce/session-duration-card" },
          { type: "page", name: "Product Views", url: "/docs/e-commerce/product-views-card" },
          { type: "page", name: "Search Analytics", url: "/docs/e-commerce/search-analytics-card" },
          { type: "page", name: "Checkout Abandonment", url: "/docs/e-commerce/checkout-abandonment-card" },
          { type: "page", name: "Mobile vs Desktop", url: "/docs/e-commerce/mobile-vs-desktop-card" },
          { type: "page", name: "Peak Hours", url: "/docs/e-commerce/peak-hours-card" },
          { type: "page", name: "Customer Journey", url: "/docs/e-commerce/customer-journey-card" },
        ],
      },
    ],
  };

  return (
    <DocsLayout
      tree={pageTree}
      {...baseOptions()}
    >
      {children}
      <Footer />
    </DocsLayout>
  );
}
