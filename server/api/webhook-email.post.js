// Alternative webhook endpoint for external email services
export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    
    // This endpoint can be used with services like:
    // - Zapier
    // - Make.com (formerly Integromat)
    // - IFTTT
    // - Custom webhook services
    
    console.log('📧 Webhook Email Data Received:')
    console.log('Timestamp:', new Date().toISOString())
    console.log('Lead Data:', JSON.stringify(body, null, 2))
    
    // You can process the webhook data here
    // and forward it to your email service
    
    return {
      success: true,
      message: 'Webhook processed successfully',
      timestamp: new Date().toISOString()
    }
    
  } catch (error) {
    console.error('Webhook processing error:', error)
    
    throw createError({
      statusCode: 500,
      statusMessage: 'Webhook processing failed'
    })
  }
})