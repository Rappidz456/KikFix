#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing Node.js path in react-native-svg...');

const svgBuildGradle = path.join(__dirname, 'node_modules/react-native-svg/android/build.gradle');

if (fs.existsSync(svgBuildGradle)) {
    let content = fs.readFileSync(svgBuildGradle, 'utf8');
    
    // Replace hardcoded "node" with system PATH lookup
    const originalLine = 'commandLine("node", "--print", "require.resolve(\'react-native/package.json\')")';
    const fixedLine = 'commandLine(System.getProperty("os.name").toLowerCase().contains("windows") ? "node.cmd" : "node", "--print", "require.resolve(\'react-native/package.json\')")';
    
    if (content.includes(originalLine)) {
        content = content.replace(originalLine, fixedLine);
        fs.writeFileSync(svgBuildGradle, content);
        console.log('✅ Fixed react-native-svg build.gradle');
    } else {
        console.log('⚠️  Pattern not found in react-native-svg build.gradle');
    }
} else {
    console.log('❌ react-native-svg build.gradle not found');
}

console.log('🎉 Node.js path fix completed!');
