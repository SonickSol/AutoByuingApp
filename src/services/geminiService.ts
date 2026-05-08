import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export enum RiskLevel {
  LOW = "low",
  MID = "mid",
  HIGH = "high",
}

export enum Severity {
  LOW = "low",
  MID = "mid",
  HIGH = "high",
}

export enum MaintenanceStatus {
  OVERDUE = "overdue",
  SOON = "soon",
  OK = "ok",
}

export interface InspectionResult {
  riskLevel: RiskLevel;
  riskSummary: string;
  knownProblems: {
    title: string;
    details: string;
    severity: Severity;
  }[];
  sellerQuestions: string[];
  maintenanceCheck: {
    item: string;
    status: MaintenanceStatus;
    frequency: string;
  }[];
  oilRecommendations: {
    unit: string;
    frequency: string;
    recommendation: string;
  }[];
  inspectionPoints: string[];
}

export interface CarDetails {
  make: string;
  model: string;
  year: number;
  mileage: number;
  fuel: string;
  body: string;
  transmission: string;
  engine: string;
  country: string;
  extra?: string;
}

export async function analyzeCar(car: CarDetails): Promise<InspectionResult> {
  const prompt = `Ти — провідний експерт з діагностики вживаних автомобілів та вторинного ринку. Покупець розглядає придбання:

Марка: ${car.make}
Модель: ${car.model}
Рік: ${car.year}
Пробіг: ${car.mileage} тис. км
Пальне: ${car.fuel}
Кузов: ${car.body}
Трансмісія: ${car.transmission}
Двигун: ${car.engine}
Країна експлуатації: ${car.country || 'не вказана'}
${car.extra ? 'Додатково: ' + car.extra : ''}

Зроби глибокий аналіз та поверни JSON об'єкт.

Вимоги:
- knownProblems: мінімум 6 пунктів, специфічних для ЦІЄЇ марки/моделі/пробігу
- sellerQuestions: мінімум 9 запитань, практичних і конкретних
- maintenanceCheck: мінімум 7 пунктів з урахуванням пробігу та регламенту. Обов'язково вкажи "frequency" (з якою частотою або на якому пробігу за регламентом потрібно робити цю роботу).
- oilRecommendations: перелік вузлів (Двигун, КПП, редуктори тощо) та рекомендації щодо заміни мастила (частота та поради "best practices").
- inspectionPoints: мінімум 8 пунктів того, що перевірити фізично.
- Враховуй країну експлуатації: дороги, реагенти, клімат, типові місцеві пошкодження.
- Всі тексти ТІЛЬКИ українською мовою.
- Будь дуже конкретним, уникай загальних фраз.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          riskLevel: { type: Type.STRING, enum: Object.values(RiskLevel) },
          riskSummary: { type: Type.STRING },
          knownProblems: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                details: { type: Type.STRING },
                severity: { type: Type.STRING, enum: Object.values(Severity) },
              },
              required: ["title", "details", "severity"],
            },
          },
          sellerQuestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          maintenanceCheck: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: { type: Type.STRING },
                status: { type: Type.STRING, enum: Object.values(MaintenanceStatus) },
                frequency: { type: Type.STRING },
              },
              required: ["item", "status", "frequency"],
            },
          },
          oilRecommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                unit: { type: Type.STRING },
                frequency: { type: Type.STRING },
                recommendation: { type: Type.STRING },
              },
              required: ["unit", "frequency", "recommendation"],
            },
          },
          inspectionPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["riskLevel", "riskSummary", "knownProblems", "sellerQuestions", "maintenanceCheck", "oilRecommendations", "inspectionPoints"],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Empty response from Gemini");
  }

  return JSON.parse(text) as InspectionResult;
}
