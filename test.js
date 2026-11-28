const url = 'https://script.google.com/macros/s/AKfycbxZ8CCjpf_tdCemHL7NFj_FYeQ0W7c2G_meIIKpqHKyqtvQTgOCbUzziIiqLBEkRSHC/exec';

fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ fullName: 'Test', phone: '0981551439' }),
  redirect: 'follow',
})
  .then(res => res.text())
  .then(data => console.log('RESPONSE:', data))
  .catch(err => console.error('ERROR:', err));
