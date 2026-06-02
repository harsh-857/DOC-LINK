const URL = 'http://localhost:5000/api/auth';

async function testAuth() {
    const email = `test${Date.now()}@example.com`;
    const password = 'password123';

    console.log(`Testing with email: ${email}`);

    // 1. Register
    console.log('1. Registering...');
    const regRes = await fetch(`${URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Test User', email, password, role: 'patient' })
    });
    const regData = await regRes.json();
    if (!regRes.ok) throw new Error(`Register failed: ${JSON.stringify(regData)}`);
    console.log('   Register Success:', regData.email);

    // 2. Login
    console.log('2. Logging in...');
    const loginRes = await fetch(`${URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    const loginData = await loginRes.json();
    if (!loginRes.ok) throw new Error(`Login failed: ${JSON.stringify(loginData)}`);
    console.log('   Login Success. Token received.');
    const token = loginData.token;

    // 3. Get Profile
    console.log('3. Fetching Profile...');
    const meRes = await fetch(`${URL}/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const meData = await meRes.json();
    if (!meRes.ok) throw new Error(`Get Me failed: ${JSON.stringify(meData)}`);
    console.log('   Profile Success:', meData.email);

    if (meData.email === email) {
        console.log('✅ ALL TESTS PASSED');
    } else {
        console.log('❌ Email mismatch');
    }
}

testAuth().catch(err => console.error(err));
