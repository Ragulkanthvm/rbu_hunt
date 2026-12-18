import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  calculateReadinessScore,
  generateNextStepChecklist,
  validateLeadForm,
} from './careerLogic';
import { buildResumeChecklistPdfBytes } from './resumeChecklistPdf';

test('buildWhatsAppUrl encodes text cleanly with RareBreed WhatsApp number', () => {
  const url = buildWhatsAppUrl('Hi Hunt team, I want to book counselling');
  assert.ok(url.startsWith('https://wa.me/916374520633?text='));
  assert.ok(url.includes('Hi%20Hunt%20team'));
});

test('calculateReadinessScore classifies Foundation Builder vs Interview Ready', () => {
  const lowResult = calculateReadinessScore({
    q1: { points: 4, phaseRef: 'Phase 01 · Foundation' },
    q2: { points: 10, phaseRef: 'Phase 02 · Targeted Applications' },
    q3: { points: 4, phaseRef: 'Phase 03 · Business English' },
    q4: { points: 4, phaseRef: 'Phase 04 · Networking' },
    q5: { points: 10, phaseRef: 'Phase 04 & 05 · Mock Reviews' },
  });
  assert.equal(lowResult.score, 32);
  assert.equal(lowResult.band, 'Foundation Builder');
  assert.equal(lowResult.recommendedTier, 'Hunt Complete (₹7,999)');

  const highResult = calculateReadinessScore({
    q1: { points: 20, phaseRef: 'Phase 01 · Foundation' },
    q2: { points: 20, phaseRef: 'Phase 02 · Targeted Applications' },
    q3: { points: 20, phaseRef: 'Phase 03 · Business English' },
    q4: { points: 10, phaseRef: 'Phase 04 · Networking' },
    q5: { points: 20, phaseRef: 'Phase 04 & 05 · Mock Reviews' },
  });
  assert.equal(highResult.score, 90);
  assert.equal(highResult.band, 'Interview Ready');
  assert.equal(highResult.priorityPhase, 'Phase 04 · Networking');
});

test('validateLeadForm catches invalid inputs and accepts valid data', () => {
  const invalid = validateLeadForm({
    name: 'A',
    email: 'not-an-email',
    phone: '123',
    status: '',
    goal: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.status);
  assert.ok(invalid.errors.goal);

  const valid = validateLeadForm({
    name: 'Aravind Kumar',
    email: 'aravind@example.com',
    phone: '+91 9876543210',
    status: 'Fresh Graduate',
    goal: 'Junior Data Analyst at a SaaS company',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('generateNextStepChecklist produces 3 concrete goal-aware items', () => {
  const steps = generateNextStepChecklist('Career Switcher', 'Backend Developer');
  assert.equal(steps.length, 3);
  assert.ok(steps[0].includes('Backend Developer'));
  assert.ok(steps[1].includes('Career Switcher'));
});

test('buildResumeChecklistPdfBytes produces valid PDF binary header and EOF', () => {
  const bytes = buildResumeChecklistPdfBytes();
  const text = new TextDecoder().decode(bytes);
  assert.ok(text.startsWith('%PDF-1.4\n'));
  assert.ok(text.trimEnd().endsWith('%%EOF'));
  assert.ok(text.includes('18-Point ATS Resume & Career Launch Checklist'));
});
