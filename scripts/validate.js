#!/usr/bin/env node
/**
 * validate.js
 * Simple validator and query tool for all_states.json
 *
 * Usage:
 *   node validate.js                         — Validate all state records
 *   node validate.js --state CA              — Print a single state's data
 *   node validate.js --query highCostLoanLaw — List states where field is true
 *   node validate.js --query triggerLeadLaw  — List states with trigger lead laws
 */

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'all_states.json');

const REQUIRED_FIELDS = [
  'name', 'abbreviation', 'regulator', 'nmls', 'licensing',
  'keyStatutes', 'highCostLoanLaw', 'escrowInterestRequired', 'triggerLeadLaw'
];

function loadData() {
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function validateAll(data) {
  const { states } = data;
  const errors = [];
  let count = 0;

  for (const [abbr, state] of Object.entries(states)) {
    count++;
    for (const field of REQUIRED_FIELDS) {
      if (!(field in state)) {
        errors.push(`${abbr}: missing required field "${field}"`);
      }
    }
    if (state.abbreviation !== abbr) {
      errors.push(`${abbr}: abbreviation field "${state.abbreviation}" does not match key`);
    }
  }

  if (errors.length === 0) {
    console.log(`✓ All ${count} state records are valid.`);
  } else {
    console.error(`✗ Found ${errors.length} error(s) across ${count} records:`);
    errors.forEach(e => console.error(`  - ${e}`));
    process.exit(1);
  }
}

function printState(data, abbr) {
  const state = data.states[abbr.toUpperCase()];
  if (!state) {
    console.error(`State "${abbr}" not found. Valid abbreviations: ${Object.keys(data.states).join(', ')}`);
    process.exit(1);
  }
  console.log(JSON.stringify(state, null, 2));
}

function queryField(data, field) {
  const results = [];
  for (const [abbr, state] of Object.entries(data.states)) {
    if (state[field] === true) {
      results.push(`${abbr} — ${state.name}`);
    }
  }
  if (results.length === 0) {
    console.log(`No states found with ${field} = true`);
  } else {
    console.log(`States where ${field} = true (${results.length}):`);
    results.forEach(r => console.log(`  ${r}`));
  }
}

function listEscrowInterest(data) {
  const results = [];
  for (const [abbr, state] of Object.entries(data.states)) {
    if (state.escrowInterestRequired) {
      const rate = state.escrowInterestRate ? `${state.escrowInterestRate}%` : (state.escrowInterestNote || 'Required');
      results.push(`${abbr} — ${state.name}: ${rate}`);
    }
  }
  console.log(`States requiring escrow interest (${results.length}):`);
  results.forEach(r => console.log(`  ${r}`));
}

function printSummary(data) {
  const states = Object.values(data.states);
  const total = states.length;
  const highCost = states.filter(s => s.highCostLoanLaw).length;
  const escrowInterest = states.filter(s => s.escrowInterestRequired).length;
  const triggerLead = states.filter(s => s.triggerLeadLaw).length;
  const usuryCap = states.filter(s => s.usuryCap !== null && s.usuryCap !== undefined).length;

  console.log(`\nUS Mortgage Regulatory Repository Summary`);
  console.log(`==========================================`);
  console.log(`Total jurisdictions:          ${total}`);
  console.log(`With high-cost loan laws:      ${highCost}`);
  console.log(`Require escrow interest:       ${escrowInterest}`);
  console.log(`Have trigger lead laws (2025+): ${triggerLead}`);
  console.log(`Have usury caps:               ${usuryCap}`);
  console.log(`\nData version: ${data.metadata.version}`);
  console.log(`Last updated: ${data.metadata.lastUpdated}`);
}

// --- Main ---
const args = process.argv.slice(2);
const data = loadData();

if (args.length === 0) {
  validateAll(data);
  printSummary(data);
} else if (args[0] === '--state' && args[1]) {
  printState(data, args[1]);
} else if (args[0] === '--query' && args[1]) {
  if (args[1] === 'escrowInterestRequired') {
    listEscrowInterest(data);
  } else {
    queryField(data, args[1]);
  }
} else if (args[0] === '--summary') {
  printSummary(data);
} else {
  console.log('Usage:');
  console.log('  node validate.js                              Validate + summary');
  console.log('  node validate.js --state <ABBR>              Print one state (e.g. --state CA)');
  console.log('  node validate.js --query <field>             States where field=true');
  console.log('  node validate.js --summary                   Print summary stats');
  console.log('\nQueryable boolean fields:');
  console.log('  highCostLoanLaw, escrowInterestRequired, triggerLeadLaw');
}
