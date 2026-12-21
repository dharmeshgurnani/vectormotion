import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

const legacyBlockRedirects = [
  { source: '/docs/finance/burn-rate-block', destination: '/docs/finance/finance-burn-rate', permanent: false },
  { source: '/docs/finance/accounts-payable-card', destination: '/docs/finance/finance-accounts-payable-card', permanent: false },
  { source: '/docs/finance/aging-receivables-card', destination: '/docs/finance/finance-aging-receivables-card', permanent: false },
  { source: '/docs/finance/asset-allocation-drift-card', destination: '/docs/finance/finance-asset-allocation-drift-card', permanent: false },
  { source: '/docs/finance/audit-log-card', destination: '/docs/finance/finance-audit-log-card', permanent: false },
  { source: '/docs/finance/budget-vs-actual-card', destination: '/docs/finance/finance-budget-vs-actual-card', permanent: false },
  { source: '/docs/finance/cac-card', destination: '/docs/finance/finance-cac-card', permanent: false },
  { source: '/docs/finance/cap-table-card', destination: '/docs/finance/finance-cap-table-card', permanent: false },
  { source: '/docs/finance/cash-flow-card', destination: '/docs/finance/finance-cash-flow-card', permanent: false },
  { source: '/docs/finance/churn-rate-card', destination: '/docs/finance/finance-churn-rate-card', permanent: false },
  { source: '/docs/finance/commodities-card', destination: '/docs/finance/finance-commodities-card', permanent: false },
  { source: '/docs/finance/compliance-status-card', destination: '/docs/finance/finance-compliance-status-card', permanent: false },
  { source: '/docs/finance/credit-score-card', destination: '/docs/finance/finance-credit-score-card', permanent: false },
  { source: '/docs/finance/debt-equity-card', destination: '/docs/finance/finance-debt-equity-card', permanent: false },
  { source: '/docs/finance/dividend-calendar-card', destination: '/docs/finance/finance-dividend-calendar-card', permanent: false },
  { source: '/docs/finance/ebitda-card', destination: '/docs/finance/finance-ebitda-card', permanent: false },
  { source: '/docs/finance/esg-score-card', destination: '/docs/finance/finance-esg-score-card', permanent: false },
  { source: '/docs/finance/esop-vesting-card', destination: '/docs/finance/finance-esop-vesting-card', permanent: false },
  { source: '/docs/finance/expense-breakdown-card', destination: '/docs/finance/finance-expense-breakdown-card', permanent: false },
  { source: '/docs/finance/forex-card', destination: '/docs/finance/finance-forex-card', permanent: false },
  { source: '/docs/finance/fraud-alerts-card', destination: '/docs/finance/finance-fraud-alerts-card', permanent: false },
  { source: '/docs/finance/fx-exposure-card', destination: '/docs/finance/finance-fx-exposure-card', permanent: false },
  { source: '/docs/finance/gross-profit-card', destination: '/docs/finance/finance-gross-profit-card', permanent: false },
  { source: '/docs/finance/income-analytics-card', destination: '/docs/finance/finance-income-analytics-card', permanent: false },
  { source: '/docs/finance/interest-coverage-card', destination: '/docs/finance/finance-interest-coverage-card', permanent: false },
  { source: '/docs/finance/inventory-turnover-card', destination: '/docs/finance/finance-inventory-turnover-card', permanent: false },
  { source: '/docs/finance/investment-card', destination: '/docs/finance/finance-investment-card', permanent: false },
  { source: '/docs/finance/loan-card', destination: '/docs/finance/finance-loan-card', permanent: false },
  { source: '/docs/finance/ltv-card', destination: '/docs/finance/finance-ltv-card', permanent: false },
  { source: '/docs/finance/mrr-card', destination: '/docs/finance/finance-mrr-card', permanent: false },
  { source: '/docs/finance/net-income-card', destination: '/docs/finance/finance-net-income-card', permanent: false },
  { source: '/docs/finance/news-feed-card', destination: '/docs/finance/finance-news-feed-card', permanent: false },
  { source: '/docs/finance/operating-margin-card', destination: '/docs/finance/finance-operating-margin-card', permanent: false },
  { source: '/docs/finance/payroll-summary-card', destination: '/docs/finance/finance-payroll-summary-card', permanent: false },
  { source: '/docs/finance/peer-comparison-card', destination: '/docs/finance/finance-peer-comparison-card', permanent: false },
  { source: '/docs/finance/portfolio-card', destination: '/docs/finance/finance-portfolio-card', permanent: false },
  { source: '/docs/finance/quick-ratio-card', destination: '/docs/finance/finance-quick-ratio-card', permanent: false },
  { source: '/docs/finance/revenue-streams-card', destination: '/docs/finance/finance-revenue-streams-card', permanent: false },
  { source: '/docs/finance/risk-heatmap-card', destination: '/docs/finance/finance-risk-heatmap-card', permanent: false },
  { source: '/docs/finance/roa-card', destination: '/docs/finance/finance-roa-card', permanent: false },
  { source: '/docs/finance/roe-card', destination: '/docs/finance/finance-roe-card', permanent: false },
  { source: '/docs/finance/savings-goal-card', destination: '/docs/finance/finance-savings-goal-card', permanent: false },
  { source: '/docs/finance/security-card', destination: '/docs/finance/finance-security-card', permanent: false },
  { source: '/docs/finance/stock-watchlist-card', destination: '/docs/finance/finance-stock-watchlist-card', permanent: false },
  { source: '/docs/finance/subscriptions-card', destination: '/docs/finance/finance-subscriptions-card', permanent: false },
  { source: '/docs/finance/tax-estimation-card', destination: '/docs/finance/finance-tax-estimation-card', permanent: false },
  { source: '/docs/finance/transactions-card', destination: '/docs/finance/finance-transactions-card', permanent: false },
  { source: '/docs/finance/treasury-yield-card', destination: '/docs/finance/finance-treasury-yield-card', permanent: false },
  { source: '/docs/finance/vendor-payments-card', destination: '/docs/finance/finance-vendor-payments-card', permanent: false },
  { source: '/docs/finance/working-capital-card', destination: '/docs/finance/finance-working-capital-card', permanent: false },
  { source: '/docs/ai-ml/rocauc-card', destination: '/docs/ai-ml/roc-auc-card', permanent: false },
  { source: '/docs/e-commerce/ecommerce-inventory-turnover-card', destination: '/docs/e-commerce/inventory-turnover-card', permanent: false },
];

// Pages that existed while VectorMotion was a paid product.
const retiredPages = ['pricing', 'checkout', 'login', 'register', 'account', 'success', 'terms', 'refund-policy', 'shipping-delivery', 'contact'];

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(www\\.)?vectormotion\\.dev' }],
        destination: 'https://vectormotion.dharmeshgurnani.com/:path*',
        permanent: true,
      },
      ...retiredPages.map((page) => ({ source: `/${page}`, destination: '/docs', permanent: true })),
      ...legacyBlockRedirects,
    ];
  },
};

export default withMDX(config);
