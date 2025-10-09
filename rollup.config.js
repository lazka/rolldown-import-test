import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import json from '@rollup/plugin-json';
import process from 'node:process';

let isRolldown = process.argv.some((arg) => arg.includes('.bin/rolldown'));

export default {
  input: 'index.js',
  output: {
    file: 'bundle.js',
    format: 'esm'
  },
  plugins: [
    !isRolldown && resolve(),
    !isRolldown && commonjs(),
    !isRolldown && json()
  ]
};