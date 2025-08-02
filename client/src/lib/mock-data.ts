export interface Indicator {
  id: string;
  name: string;
  description: string;
  category: string;
  definition: string;
  trend: 'rising' | 'declining' | 'stable';
  explanation: string;
  bullishStocks: string[];
  bearishStocks: string[];
  reasoning: string;
}

export interface Metric {
  id: string;
  name: string;
  description: string;
  category: string;
  definition: string;
  trend: 'rising' | 'declining' | 'stable';
  explanation: string;
  bullishStocks: string[];
  bearishStocks: string[];
  reasoning: string;
}

export const indicators: Indicator[] = [
  {
    id: 'vix-fear',
    name: 'VIX Fear Index',
    description: 'Market volatility and fear sentiment analysis',
    category: 'Sentiment',
    definition: 'The VIX, or Volatility Index, measures the market\'s expectation of 30-day volatility. Often called the "fear gauge," it spikes during market uncertainty and drops during calm periods.',
    trend: 'declining',
    explanation: 'Currently showing decreased volatility expectations, suggesting market complacency. Historically, extremely low VIX readings can precede sudden market corrections.',
    bullishStocks: ['Technology stocks', 'Growth companies', 'High-beta stocks'],
    bearishStocks: ['Defensive stocks', 'Utilities', 'Consumer staples'],
    reasoning: 'Low volatility periods typically favor risk-on assets and growth stocks, while defensive plays become less attractive.'
  },
  {
    id: 'insider-trading',
    name: 'Insider Trading Patterns',
    description: 'Corporate insider buying and selling activity',
    category: 'Sentiment',
    definition: 'Tracks the buying and selling patterns of corporate insiders (executives, directors, and large shareholders) who have access to material non-public information.',
    trend: 'rising',
    explanation: 'Increased insider buying activity suggests corporate executives are confident in their companies\' prospects and believe shares are undervalued.',
    bullishStocks: ['Companies with high insider buying', 'Small-cap stocks', 'Value stocks'],
    bearishStocks: ['Companies with heavy insider selling', 'Overvalued growth stocks'],
    reasoning: 'Insiders have the best understanding of their companies\' fundamentals and future prospects, making their trading patterns valuable signals.'
  },
  {
    id: 'google-trends',
    name: 'Google Search Trends',
    description: 'Public interest and search volume for financial terms',
    category: 'Behavioral',
    definition: 'Analyzes Google search volume for financial terms, stock symbols, and economic concepts to gauge public interest and sentiment.',
    trend: 'stable',
    explanation: 'Search trends for investment-related terms remain elevated, indicating sustained retail investor interest despite market volatility.',
    bullishStocks: ['Retail-focused brokerages', 'Popular meme stocks', 'Cryptocurrency-related stocks'],
    bearishStocks: ['Traditional financial advisors', 'High-fee investment products'],
    reasoning: 'High search volume for investment terms typically correlates with retail investor activity and can predict short-term market movements.'
  },
  {
    id: 'shipping-rates',
    name: 'Baltic Dry Index',
    description: 'Global shipping rates as economic indicator',
    category: 'Economic',
    definition: 'The Baltic Dry Index measures the cost of shipping dry bulk commodities (iron ore, coal, grain) across major shipping routes.',
    trend: 'rising',
    explanation: 'Rising shipping rates indicate increased demand for raw materials and global trade activity, suggesting economic expansion.',
    bullishStocks: ['Shipping companies', 'Commodity stocks', 'Infrastructure companies'],
    bearishStocks: ['Companies dependent on raw material imports', 'High shipping cost businesses'],
    reasoning: 'Higher shipping costs reflect increased global trade and commodity demand, benefiting related sectors while pressuring cost-sensitive industries.'
  }
];

export const metrics: Metric[] = [
  {
    id: 'underwear-index',
    name: "Men's Underwear Index",
    description: 'Economic health indicator based on underwear sales patterns',
    category: 'Consumer',
    definition: 'The Men\'s Underwear Index tracks underwear sales as an economic indicator. The theory suggests that underwear purchases are delayed during economic hardship since they\'re not visible to others.',
    trend: 'rising',
    explanation: 'Recent uptick in sales suggests improving consumer confidence and discretionary spending. When people feel financially secure, they replace basic necessities.',
    bullishStocks: ['Consumer discretionary', 'Retail chains', 'Apparel manufacturers'],
    bearishStocks: ['Discount retailers', 'Dollar stores', 'Thrift chains'],
    reasoning: 'Rising underwear sales historically correlate with broader consumer spending increases, benefiting discretionary retail while reducing demand for value alternatives.'
  },
  {
    id: 'skyscraper-index',
    name: 'Skyscraper Index',
    description: 'Economic bubble indicator through tallest building construction',
    category: 'Economic',
    definition: 'The Skyscraper Index correlates the construction of the world\'s tallest buildings with economic bubbles and subsequent market crashes.',
    trend: 'stable',
    explanation: 'Current lack of record-breaking skyscraper projects suggests more rational capital allocation, potentially indicating market stability.',
    bullishStocks: ['Conservative banks', 'Value stocks', 'Dividend-paying companies'],
    bearishStocks: ['Speculative construction', 'Highly leveraged REITs', 'Bubble-prone sectors'],
    reasoning: 'Absence of vanity projects typically indicates more prudent capital allocation and reduced speculative excess in the economy.'
  },
  {
    id: 'lipstick-effect',
    name: 'Lipstick Effect Metric',
    description: 'Economic downturn indicator via small luxury goods sales',
    category: 'Consumer',
    definition: 'The Lipstick Effect suggests that during economic downturns, consumers buy more small luxury items like cosmetics instead of expensive goods.',
    trend: 'declining',
    explanation: 'Decreasing sales of small luxury items may indicate either economic improvement (people buying bigger items) or severe downturn (cutting all discretionary spending).',
    bullishStocks: ['Luxury goods companies', 'Premium retailers', 'High-end services'],
    bearishStocks: ['Discount cosmetics', 'Value beauty brands', 'Low-cost alternatives'],
    reasoning: 'Declining lipstick sales often precede either economic recovery (shift to larger purchases) or deeper recession (elimination of all discretionary spending).'
  },
  {
    id: 'big-mac-index',
    name: 'Big Mac Currency Index',
    description: 'Purchasing power parity through McDonald\'s pricing',
    category: 'Currency',
    definition: 'The Big Mac Index uses McDonald\'s Big Mac prices worldwide to determine whether currencies are over or undervalued relative to the US dollar.',
    trend: 'stable',
    explanation: 'Current Big Mac prices suggest most major currencies are fairly valued, indicating stable international purchasing power relationships.',
    bullishStocks: ['Fairly valued international stocks', 'Balanced currency ETFs', 'Global diversified funds'],
    bearishStocks: ['Overvalued currency plays', 'Single-country concentrated funds'],
    reasoning: 'Fair currency valuations reduce exchange rate risks and create more stable conditions for international investments and trade.'
  }
];

export function getIndicatorById(id: string): Indicator | undefined {
  return indicators.find(indicator => indicator.id === id);
}

export function getMetricById(id: string): Metric | undefined {
  return metrics.find(metric => metric.id === id);
}

export function searchIndicators(query: string): Indicator[] {
  const lowercaseQuery = query.toLowerCase();
  return indicators.filter(
    indicator =>
      indicator.name.toLowerCase().includes(lowercaseQuery) ||
      indicator.description.toLowerCase().includes(lowercaseQuery) ||
      indicator.category.toLowerCase().includes(lowercaseQuery)
  );
}

export function searchMetrics(query: string): Metric[] {
  const lowercaseQuery = query.toLowerCase();
  return metrics.filter(
    metric =>
      metric.name.toLowerCase().includes(lowercaseQuery) ||
      metric.description.toLowerCase().includes(lowercaseQuery) ||
      metric.category.toLowerCase().includes(lowercaseQuery)
  );
}
