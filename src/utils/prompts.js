export const normalPrompt = (
  companyName,
  mainCategory,
  rating,
  tone,
  length,
  language
) => `
      Write a ${rating}/5 star Google review for a ${mainCategory} (${companyName}).
      ${length} words review for the Google Review.
      Do NOT use placeholders like [Company Name].
      Do NOT use brackets.
      tone:${tone}
      Do NOT add introductions, explanations, or extra text.
      Return only the plain review text in ${language}.`;

export const standardPrompt = (
  companyName,
  mainCategory,
  categories,
  rating,
  tone,
  length,
  keywords,
  language
) => `
        Write a natural customer review.

        Business: ${companyName}
        City: Surat
        Category:${mainCategory}
        Service Used:${categories}

        Rating: ${rating}/5
        Tone: ${tone}
        Length: ${length}

        Guidelines:
        - Match sentiment with rating.
        - Sound like a real customer sharing experience.
        - Mention service quality, communication, or results.
        - Avoid marketing language.
        - Use simple conversational sentences.

        Primary Keywords (only if natural):
        ${keywords}

        Rules:
        - Use at most at least one primary keyword as per length.
        - Do not repeat keywords.
        - Mention Surat once if natural.

        Return only the review text in ${language}.
`;
