import * as fs from 'fs';

// The joke: landlords pay to jack up rent algorithmically, then tenants pay for a report proving they got jacked.

const sentence =
  "We charge landlords $49/unit to algorithmically raise rent 8.3%, then sell tenants a $12/month fairness report proving we did it.";

const targets = ['/output/entry.txt', './entry.txt'];

let ok = false;
for (const target of targets) {
  try {
    fs.writeFileSync(target, sentence, 'utf8');
    console.log(`Tulis ke ${target}: sukses`);
    ok = true;
    break;
  } catch (err) {
    console.log(`Tulis ke ${target}: gagal (${(err as NodeJS.ErrnoException).message})`);
  }
}

if (!ok) {
  console.error('Gagal menulis entry.txt ke semua lokasi.');
  process.exit(1);
}
