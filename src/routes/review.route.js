import { Router } from 'express';
import { CONFIG } from '../config/config.js';
import { GoogleGenAI } from '@google/genai';
import { normalPrompt, standardPrompt } from './../utils/prompts.js';
import userService from '../services/user.service.js';
const router = Router();

// Gemini Client
const ai = new GoogleGenAI({
  apiKey: CONFIG.genAiKey,
});

router.post('/generate', async (req, res) => {
  const { companyId, categories, rating, tone, length, keywords,language } = req.body;

  try {
    const user = await userService.findUserByCompanyId(companyId);
    if (!user) {
      return res.render('404');
    }

    const prompt =
      user.planId.name === 'Normal'
        ? normalPrompt(
            user.companyName,
            user.mainCategory,
            rating,
            tone,
            length,
            language
          )
        : standardPrompt(
            user.companyName,
            user.mainCategory,
            categories,
            rating,
            tone,
            length,
            keywords,
            language
          );

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite',
      contents: prompt,
      generationConfig: {
        temperature: 0.8,
      },
    });

    const review = response.text.replace(/\n/g, ' ').trim();

    res.status(200).json({ review });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

export default router;
