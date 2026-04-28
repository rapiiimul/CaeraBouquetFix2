/**
 * Quick test untuk check apakah API accessible
 * Run ini di browser console atau import di component
 */

export async function testApiConnection() {
  console.log('🔍 Testing API Connection...\n')

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://api.caerabouquet.shop"
  const healthEndpoint = `${apiUrl}/health/`

  console.log(`API Base URL: ${apiUrl}`)
  console.log(`Testing: ${healthEndpoint}\n`)

  try {
    const response = await fetch(healthEndpoint)
    console.log(`✅ Health Check Status: ${response.status}`)
    console.log(`✅ Status Text: ${response.statusText}`)

    if (response.ok) {
      const data = await response.json()
      console.log(`✅ Response:`, data)
      console.log('\n✅ API is ACCESSIBLE!')
      return true
    } else {
      console.log('⚠️ API returned non-OK status')
      return false
    }
  } catch (error: any) {
    console.error('❌ API Connection Failed!')
    console.error('Error Type:', error.constructor.name)
    console.error('Error Message:', error.message)

    if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
      console.error('\n🔴 Likely CORS or Network Issue!')
      console.error('Possible causes:')
      console.error('  1. Backend CORS not configured')
      console.error('  2. Backend API offline')
      console.error('  3. Network/Firewall blocking')
    }

    return false
  }
}

/**
 * Test login endpoint
 */
export async function testLoginEndpoint(email: string, password: string) {
  console.log('🔍 Testing Login Endpoint...\n')

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://api.caerabouquet.shop"
  const loginEndpoint = `${apiUrl}/auth/login/`

  console.log(`Testing: ${loginEndpoint}\n`)

  try {
    const response = await fetch(loginEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })

    console.log(`Status: ${response.status} ${response.statusText}`)

    const data = await response.json()
    console.log('Response:', data)

    if (response.ok) {
      console.log('\n✅ Login Endpoint Working!')
      return { success: true, data }
    } else {
      console.log('\n⚠️ Login failed with error:', data)
      return { success: false, error: data }
    }
  } catch (error: any) {
    console.error('❌ Login Test Failed!')
    console.error('Error:', error.message)
    return { success: false, error: error.message }
  }
}

/**
 * Run all tests
 */
export async function runAllTests(email?: string, password?: string) {
  console.clear()
  console.log('═══════════════════════════════════════')
  console.log('🧪 API Connection Tests')
  console.log('═══════════════════════════════════════\n')

  const healthOk = await testApiConnection()

  if (healthOk && email && password) {
    console.log('\n---\n')
    await testLoginEndpoint(email, password)
  }

  console.log('\n═══════════════════════════════════════')
}
