const fs = require('fs');
const path = require('path');

const actionsDir = path.join(__dirname, '../src/actions');
const outputFile = path.join(__dirname, '../src/steps/generated.steps.ts');

let output = `import { bdd } from '../fixtures/stepsCore';\n`;
output += `// ==========================================================\n`;
output += `// AUTOMATICALLY GENERATED STEP DEFINITIONS - DO NOT EDIT MANUALLY\n`;
output += `// ==========================================================\n\n`;

if (fs.existsSync(actionsDir)) {
    const files = fs.readdirSync(actionsDir);
    files.forEach(file => {
        if (!file.endsWith('.ts')) return;
        const content = fs.readFileSync(path.join(actionsDir, file), 'utf8');
        
        const classMatch = content.match(/export class (\w+)/);
        if (!classMatch) return;
        const className = classMatch[1];
        const contextKey = className.charAt(0).toLowerCase() + className.slice(1);
        
        const regex = /@autoStep\(\s*['"]([^'"]+)['"]\s*\)\s*[\r\n\s]*async\s+(\w+)/g;
        let match;
        while ((match = regex.exec(content)) !== null) {
            const pattern = match[1];
            const methodName = match[2];
            
            // 💡 Count how many parameters are expected in the Cucumber expression (e.g., {string})
            const paramMatches = pattern.match(/\{[^}]+\}/g);
            const paramCount = paramMatches ? paramMatches.length : 0;
            
            // Construct explicit arguments (e.g., "arg1, arg2") to satisfy the framework's strict arity check
            const argsArray = [];
            for (let i = 1; i <= paramCount; i++) {
                argsArray.push(`arg${i}`);
            }
            const argsStr = argsArray.length > 0 ? `, ${argsArray.join(', ')}` : '';
            
            output += `bdd.Step('${pattern}', async ({ testContext }${argsStr}) => {\n`;
            output += `    await testContext.${contextKey}.${methodName}(${argsArray.join(', ')});\n`;
            output += `});\n\n`;
        }
    });
}

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, output, 'utf8');
console.log('✅ Synchronized @autoStep definitions successfully.');