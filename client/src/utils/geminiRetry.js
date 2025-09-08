const retryGeminiRequest = async (model, prompt, retries = 3, delay = 2000) => {
  for (let i = 0; i < retries; i++) {
    try {
      const result = await model.generateContent(prompt);
      return result;
    } catch (err) {
      if (err.message.includes("503") && i < retries - 1) {
        await new Promise(res => setTimeout(res, delay * Math.pow(2, i))); // exponential backoff
      } else {
        throw err;
      }
    }
  }
};
module.exports = retryGeminiRequest;