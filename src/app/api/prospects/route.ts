import { NextResponse } from 'next/server';

const mockProspects = [
  {
    id: 1,
    name: "Elena Rodriguez",
    role: "Director of AI Automation",
    company: "TechFlow Enterprises",
    track: "Track B: AI Builders",
    postSignal: "Hiring growing team",
    postHook: "Just mentioned struggling to scale their internal LLM evaluation pipeline in her latest post.",
    score: 95,
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "VP Quantitative Research",
    company: "Alpha Sigma Capital",
    track: "Track A: Quant/Finance",
    postSignal: "Pain point discussion",
    postHook: "Posted about the latency issues they face with current data feeds during high-volatility events.",
    score: 92,
  }
];

export async function GET() {
  /**
   * TODO: Fetch prospects from database or active Apify dataset here.
   */
  return NextResponse.json({ 
    status: 'success', 
    prospects: mockProspects 
  });
}
