"use server"

export async function scanJobCard(base64Image: string) {
  // Here, we use the key WITHOUT 'NEXT_PUBLIC' because it stays on the server
  const API_KEY = process.env.GEMINI_API_KEY; 
  const prompt = "Look at this Bondor job card. Extract the 'Project No' as 'id' and 'Client' as 'customer'. Return ONLY JSON: {'id': 'MQ...', 'customer': '...'}";

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: "image/jpeg", data: base64Image } }] }]
      })
    });
    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;
    return JSON.parse(text.replace(/```json|```/g, ""));
  } catch (e) {
    return null;
  }
}
