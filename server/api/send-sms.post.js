export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    
    console.log('📱 SMS Request received:', {
      recipients: body.recipients,
      messageLength: body.message?.length,
      timestamp: new Date().toISOString()
    })
    
    // Check if API token is configured
    const apiToken = process.env.SMS_API_TOKEN
    if (!apiToken || apiToken === 'YOUR_VALID_SMS_API_TOKEN_HERE') {
      throw new Error('SMS_API_TOKEN environment variable is not configured with a valid token. Please update your .env file with a valid SMS API token from https://dashboard.smsapi.lk')
    }
    
    // Validate input
    if (!body.message || !body.recipients || !Array.isArray(body.recipients)) {
      throw new Error('Invalid SMS data: message and recipients array required')
    }
    
    // Clean phone numbers (remove spaces, ensure proper format)
    const cleanedRecipients = body.recipients.map(phone => {
      let cleaned = phone.toString().replace(/\s+/g, '')
      
      // If number starts with 0, replace with +94
      if (cleaned.startsWith('0')) {
        cleaned = '+94' + cleaned.substring(1)
      }
      // If number doesn't start with +, add +94
      else if (!cleaned.startsWith('+')) {
        cleaned = '+94' + cleaned
      }
      
      return cleaned
    })
    
    // Convert array to comma-separated string as required by the API
    const smsData = {
      sender_id: 'POS Masters',
      message: body.message,
      recipient: cleanedRecipients.join(',')
    }
    
    console.log('📤 Sending SMS with data:', {
      sender_id: smsData.sender_id,
      recipient: smsData.recipient,
      messagePreview: smsData.message.substring(0, 50) + '...',
      tokenLength: apiToken.length
    })
    
    // Send SMS using the provided API
    const response = await $fetch('https://dashboard.smsapi.lk/api/v3/sms/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: smsData
    })
    
    console.log('✅ SMS API Response:', response)
    
    return {
      success: true,
      message: 'SMS sent successfully',
      sentTo: cleanedRecipients,
      apiResponse: response
    }
    
  } catch (error) {
    console.error('❌ SMS sending error:', error)
    
    // Log detailed error for debugging
    console.error('Error details:', {
      message: error.message,
      statusCode: error.statusCode,
      statusMessage: error.statusMessage,
      data: error.data,
      stack: error.stack
    })
    
    // Provide more specific error messages
    let errorMessage = 'Failed to send SMS'
    if (error.statusCode === 403) {
      errorMessage = 'SMS API authentication failed. The API token may be invalid, expired, or lacks permissions. Please verify your SMS_API_TOKEN in the .env file.'
    } else if (error.statusCode === 401) {
      errorMessage = 'SMS API token is invalid or expired. Please update your SMS_API_TOKEN in the .env file.'
    } else if (error.statusCode === 422) {
      errorMessage = 'SMS API request format error. Please check the message content and recipient format.'
    } else if (error.statusCode === 429) {
      errorMessage = 'SMS API rate limit exceeded. Please try again later.'
    } else if (error.message.includes('SMS_API_TOKEN environment variable is not configured')) {
      errorMessage = error.message
    }
    
    return {
      success: false,
      message: errorMessage,
      error: error.message,
      errorDetails: {
        statusCode: error.statusCode,
        statusMessage: error.statusMessage,
        data: error.data
      }
    }
  }
})