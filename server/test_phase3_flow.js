const URL = 'http://localhost:5000/api';

async function testPhase3() {
    const timestamp = Date.now();
    const docEmail = `doc${timestamp}@example.com`;
    const patEmail = `pat${timestamp}@example.com`;
    const password = 'password123';

    console.log('--- STARTING PHASE 3 TEST ---');

    // 1. Register Doctor
    console.log('\n1. Registering Doctor...');
    const docRes = await fetch(`${URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Dr. House', email: docEmail, password, role: 'doctor' })
    });
    const docData = await docRes.json();
    if (!docRes.ok) throw new Error(`Doc Register failed: ${JSON.stringify(docData)}`);
    console.log(`   Doctor Created: ${docData._id}`);
    const docToken = docData.token;

    // 2. Register Patient
    console.log('\n2. Registering Patient...');
    const patRes = await fetch(`${URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Marty McFly', email: patEmail, password, role: 'patient' })
    });
    const patData = await patRes.json();
    if (!patRes.ok) throw new Error(`Patient Register failed: ${JSON.stringify(patData)}`);
    console.log(`   Patient Created: ${patData._id}`);
    const patToken = patData.token;

    // 3. Patient: List Doctors
    console.log('\n3. Patient fetching doctors...');
    const docsListRes = await fetch(`${URL}/auth/doctors`, {
        headers: { 'Authorization': `Bearer ${patToken}` }
    });
    const docsList = await docsListRes.json();
    console.log(`   Found ${docsList.length} doctors.`);
    const targetDoc = docsList.find(d => d.email === docEmail);
    if (!targetDoc) throw new Error('Newly created doctor not found in listing!');

    // 4. Patient: Book Appointment
    console.log('\n4. Patient booking appointment...');
    const bookRes = await fetch(`${URL}/appointments`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${patToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            doctorId: targetDoc._id,
            date: new Date().toISOString(),
            notes: "Flu symptoms"
        })
    });
    const appointment = await bookRes.json();
    if (!bookRes.ok) throw new Error(`Booking failed: ${JSON.stringify(appointment)}`);
    console.log(`   Appointment Booked: ${appointment._id}`);

    // 5. Doctor: Check Appointments
    console.log('\n5. Doctor checking appointments...');
    const docApptsRes = await fetch(`${URL}/appointments`, {
        headers: { 'Authorization': `Bearer ${docToken}` }
    });
    const docAppts = await docApptsRes.json();
    console.log(`   Doctor has ${docAppts.length} appointments.`);

    if (docAppts.some(a => a._id === appointment._id)) {
        console.log('\n✅ SUCCESS: Doctor sees the new appointment.');
    } else {
        console.log('\n❌ FAILURE: Doctor cannot see the appointment.');
    }
}

testPhase3().catch(err => console.error(err));
