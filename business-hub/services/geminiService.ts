
import { GoogleGenAI } from "@google/genai";
import { Product, Sale, Expense } from '../types';

export const getBusinessInsights = async (
  products: Product[],
  sales: Sale[],
  expenses: Expense[]
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    As a professional business advisor, analyze the following small business data and provide 3-4 actionable insights:
    
    Products (Count: ${products.length}): ${JSON.stringify(products.slice(0, 5))}
    Recent Sales (Count: ${sales.length}): ${JSON.stringify(sales.slice(0, 5))}
    Recent Expenses (Total Count: ${expenses.length}): ${JSON.stringify(expenses.slice(0, 5))}
    
    Please focus on:
    1. Inventory health (low stock issues).
    2. Profitability suggestions.
    3. Expense management.
    
    Keep the tone professional, encouraging, and concise. Format the response in Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Unable to generate insights at this moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI advisor. Please try again later.";
  }
};
