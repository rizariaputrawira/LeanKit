import { readFileSync, writeFileSync } from 'node:fs';

const [output = 'dist/worker.txt', source = 'worker.txt'] = process.argv.slice(2);
const status = readFileSync(source, 'utf8').trim();
if (!status) throw new Error('Missing worker status');
writeFileSync(output, `${status}\n`);
