const { createDefaultPreset } = require('ts-jest');

const presetConfig = createDefaultPreset();

/** @type {import('jest').Config} */
module.exports = {
  ...presetConfig,
  testEnvironment: 'node',
};