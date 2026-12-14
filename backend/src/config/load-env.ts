import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';

// Node preserves values already supplied by the shell or container.
if (existsSync('.env')) loadEnvFile('.env');
