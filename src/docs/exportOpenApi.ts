import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import YAML from 'yaml';
import { openApiSpec } from './openapi';

const outputPath = resolve(__dirname, '..', '..', 'openapi.yaml');
const yamlContent = YAML.stringify(openApiSpec);
writeFileSync(outputPath, yamlContent, 'utf8');
console.log(`Exported OpenAPI 3.0 specification to ${outputPath}`);
