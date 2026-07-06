import * as fs from 'fs';
import * as path from 'path';

const root = '/Users/kyllian/Documents/Development/git/my_agent_harness';

// Create all directories
const dirs = [
  'typescript/src',
  'typescript/src/llm',
  'typescript/src/context',
  'typescript/src/memory',
  'typescript/src/tools',
  'typescript/tests',
];

dirs.forEach(dir => {
  fs.mkdirSync(path.join(root, dir), { recursive: true });
});