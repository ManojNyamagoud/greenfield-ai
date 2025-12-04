import { config } from 'dotenv';
config();

import '@/ai/flows/predict-market-prices.ts';
import '@/ai/flows/analyze-soil-quality.ts';
import '@/ai/flows/detect-crop-diseases.ts';
import '@/ai/flows/summarize-farm-expenses.ts';
import '@/ai/flows/voice-assistant-flow.ts';
