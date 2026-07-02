import * as fs from 'fs';

const content = fs.readFileSync('neetcode-150-raw.json', 'utf8');
const rawData = JSON.parse(content);

const keys = Object.keys(rawData);
let sampleProblem: any = null;
keys.forEach(k => {
  const qMap = rawData[k];
  const qNames = Object.keys(qMap);
  qNames.forEach(qName => {
    if (!sampleProblem) {
      sampleProblem = { name: qName, ...qMap[qName] };
    }
  });
});

console.log("Sample Problem structure:", sampleProblem);
