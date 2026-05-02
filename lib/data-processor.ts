export interface ProcessedUser {
  user_id: string;
  age: number;
  income: number;
  customer_type: string;
  last_active: string;
  messages_sent: number;
  messages_opened: number;
  clicks: number;
  purchases: number;
  campaign_response: string;
  churn_risk: string;
  preferred_channel: string;
  engagement_score: number;
  segment: string;
  attributes: any; // Raw attributes for storage
}

export function processDataset(data: any[]): ProcessedUser[] {
  return data.map((row, index) => {
    // 1. Intelligent Field Mapping
    const mappedRow = { ...row };
    if (mappedRow.views !== undefined) mappedRow.clicks = mappedRow.views;
    if (mappedRow.MntWines !== undefined) mappedRow.purchases = mappedRow.MntWines;
    if (mappedRow.Response !== undefined) mappedRow.campaign_response = mappedRow.Response;

    // 2. Handle Missing Data & Normalize
    const user_id = mappedRow.user_id || mappedRow.id || `user_${index + 1}`;
    const age = Number(mappedRow.age) || 0;
    const income = Number(mappedRow.income) || 0;
    const customer_type = mappedRow.customer_type || "Standard";
    const last_active = mappedRow.last_active || new Date().toISOString();
    const messages_sent = Number(mappedRow.messages_sent) || 0;
    const messages_opened = Number(mappedRow.messages_opened) || 0;
    const clicks = Number(mappedRow.clicks) || 0;
    const purchases = Number(mappedRow.purchases) || 0;
    const campaign_response = mappedRow.campaign_response ? String(mappedRow.campaign_response) : "None";
    const churn_risk = mappedRow.churn_risk ? String(mappedRow.churn_risk).toLowerCase() : "low";
    const preferred_channel = mappedRow.preferred_channel || "Email";

    // 3. Compute Derived Metrics
    // engagement_score = (messages_opened * 0.3) + (clicks * 0.4) + (purchases * 0.3)
    let engagement_score = (messages_opened * 0.3) + (clicks * 0.4) + (purchases * 0.3);
    
    // Cap at 100 for percentage scale or keep it raw. The prompt implies it's a score out of 100 (since > 70 is High Value).
    // Let's cap at 100 to ensure it falls within expected bounds, or leave it if absolute numbers are expected. 
    // We will cap it at 100.
    if (engagement_score > 100) engagement_score = 100;

    // 4. User Segmentation
    let segment = "Medium";
    if (engagement_score > 70) {
      segment = "High Value";
    } else if (engagement_score >= 40 && engagement_score <= 70) {
      segment = "Medium";
    } else {
      segment = "At Risk";
    }

    if (churn_risk === "high") {
      segment = "At Risk";
    }

    return {
      user_id,
      age,
      income,
      customer_type,
      last_active,
      messages_sent,
      messages_opened,
      clicks,
      purchases,
      campaign_response,
      churn_risk,
      preferred_channel,
      engagement_score: Number(engagement_score.toFixed(2)),
      segment,
      attributes: mappedRow // Keep original row data for JSONB column
    };
  });
}
