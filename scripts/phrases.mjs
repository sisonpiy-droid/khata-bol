// Runs realistic shopkeeper phrases through the dialogue engine (no server, no keys) and prints what Khata Bol would do.
// Use it to spot phrases the parser does not understand:  node scripts/phrases.mjs
process.env.ANTHROPIC_API_KEY = ''
process.env.GEMINI_API_KEY = ''
const { openDb } = await import('../server/db.js')
const { converse } = await import('../server/dialog.js')

const db = openDb(':memory:')
const PHRASES = {
  credit: [
    'Ramesh ko 500 rupaye udhaar diye', 'Ramesh ko paanch sau udhaar', 'Suresh ne 300 ka saman liya',
    'Kavita ko dhai sau ka udhaar de diya', 'Priya ko 1200 rupaye ka udhaar', 'रमेश को पाँच सौ रुपये उधार दिए',
    'Ramesh ko 500 ka samaan diya', 'give Ramesh 500 rupees credit', 'Ramesh took 300 on credit',
    'Ramesh ka 500 likh do', 'Ramesh ke naam 500 likho', 'Suresh ko derh sau diya udhaar', 'Ramesh ko saade teen sau',
    'Mohan ko 750 udhaar', 'Ramesh ko ek hazaar ka udhaar', 'Ramesh ne 500 ka maal udhaar mein liya',
  ],
  payment: [
    'Ramesh ne 200 rupaye wapas diye', 'Ramesh ne do sau diye wapas', 'Suresh ne 450 de diye', 'Kavita ne 300 rupaye diye',
    'Ramesh paid 200', 'Ramesh se 200 mile', 'Ramesh ne 200 chuka diye', 'रमेश ने दो सौ रुपये वापस दिए',
    'Ramesh ne paise lauta diye 200', 'Ramesh ka 200 aa gaya', 'Priya ne poora hisaab chuka diya',
  ],
  ask: [
    'Ramesh ka kitna baaki hai?', 'Ramesh ka hisaab batao', 'How much does Ramesh owe?', 'Ramesh ka balance',
    'Total kitna baaki hai?', 'Sabse zyada udhaar kiska hai?', 'kaun kaun udhaar mein hai', 'Ramesh ka kitna udhaar hai',
    'रमेश का कितना बाकी है', 'Suresh ke kitne paise dene hain',
  ],
  reports: ['Aaj ka hisaab batao', 'Is hafte ka hisaab batao', 'Aaj kitni payment aayi?', 'Aaj kitna udhaar diya?', 'Kitni payment overdue hai?', 'Aaj kis kis ki payment due hai?'],
  reminders: [
    'Ramesh ko kal payment ke liye yaad dilana', 'Suresh ko Monday ko payment karni hai', 'Priya se paanch tareekh ko paise lene hain',
    'Kal subah nau baje Kavita ka reminder laga do', 'Ramesh ka reminder cancel karo', 'Ramesh ki payment kal tak leni hai',
  ],
  other: ['Pichhli entry galat thi', 'Haan', 'Nahi', 'Namaste', 'kuch bhi', 'Ramesh', '500'],
}

let n = 0
for (const [group, list] of Object.entries(PHRASES)) {
  console.log(`\n## ${group}`)
  for (const text of list) {
    const session = `phr-${group}-${++n}-aaaaaaaa`
    let r
    try { r = await converse(db, { session, text, lang: 'hi-IN', reply: 'en-IN' }) }
    catch (e) { r = { state: 'ERROR', say: String(e.message) } }
    const kind = r.card?.kind ?? r.card?.type ?? ''
    console.log(`${text}\n   -> ${r.state}${kind ? ` [${kind}]` : ''} | ${String(r.say).replace(/\s+/g, ' ').slice(0, 110)}`)
  }
}
