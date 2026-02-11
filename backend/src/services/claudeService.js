import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

export async function analyzeDebrisRisk(debrisData) {
  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `Analyze the following space debris data and provide risk assessment and insights:

${JSON.stringify(debrisData, null, 2)}

Please provide:
1. Overall risk level (LOW, MEDIUM, HIGH, CRITICAL)
2. Key hazards identified
3. Recommended mitigation strategies
4. Interesting observations`
        }
      ]
    });

    return {
      analysis: message.content[0].type === 'text' ? message.content[0].text : '',
      timestamp: new Date(),
      model: 'claude-3-5-sonnet-20241022'
    };
  } catch (error) {
    console.error('Claude API error:', error);
    throw new Error('Failed to analyze debris data');
  }
}

export async function generateDebrisInsights(debrisArray) {
  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 512,
      messages: [
        {
          role: 'user',
          content: `Given this space debris population: ${debrisArray.length} objects. Provide 3 interesting facts or insights about space debris in general that relate to this data.`
        }
      ]
    });

    return {
      insights: message.content[0].type === 'text' ? message.content[0].text : '',
      timestamp: new Date()
    };
  } catch (error) {
    console.error('Claude API error:', error);
    throw new Error('Failed to generate insights');
  }
}
