import * as fs from 'fs';

const content = fs.readFileSync('striver-a2z-raw.json', 'utf8');

// Replace control characters (except tab/newline/carriage return) to prevent JSON parse errors
const cleanJson = content.replace(/[\x00-\x1f]/g, (match) => {
  if (match === '\n' || match === '\r' || match === '\t') {
    return match;
  }
  return '';
});

try {
  const rawData = JSON.parse(cleanJson);
  console.log(`Parsed successfully! Steps count: ${rawData.length}`);
  let totalQuestions = 0;
  rawData.forEach((step: any) => {
    let stepQ = 0;
    step.sub_steps.forEach((sub: any) => {
      sub.topics.forEach((topic: any) => {
        stepQ++;
        totalQuestions++;
      });
    });
    console.log(`  Step ${step.step_no}: "${step.step_title}" | Questions: ${stepQ}`);
  });
  console.log(`Total questions: ${totalQuestions}`);
} catch (e: any) {
  console.error("Parsing failed:", e.message);
}
