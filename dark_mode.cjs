const fs = require('fs');
const path = require('path');

const dir = './src/components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

const replacements = {
  'bg-white': 'bg-white dark:bg-gray-900',
  'bg-gray-50': 'bg-gray-50 dark:bg-gray-950',
  'text-gray-900': 'text-gray-900 dark:text-white',
  'text-gray-800': 'text-gray-800 dark:text-gray-200',
  'text-gray-700': 'text-gray-700 dark:text-gray-300',
  'text-gray-600': 'text-gray-600 dark:text-gray-400',
  'text-gray-500': 'text-gray-500 dark:text-gray-400',
  'text-gray-400': 'text-gray-400 dark:text-gray-500', 
  'border-gray-100': 'border-gray-100 dark:border-gray-800',
  'border-gray-200': 'border-gray-200 dark:border-gray-700',
  'border-gray-300': 'border-gray-300 dark:border-gray-600',
  'hover:bg-gray-50': 'hover:bg-gray-50 dark:hover:bg-gray-800',
  'hover:border-gray-200': 'hover:border-gray-200 dark:hover:border-gray-700',
  'hover:border-gray-300': 'hover:border-gray-300 dark:hover:border-gray-600',
  'bg-primary-50': 'bg-primary-50 dark:bg-primary-900/30',
  'bg-primary-100': 'bg-primary-100 dark:bg-primary-900/50',
  'border-primary-100': 'border-primary-100 dark:border-primary-800',
  'border-primary-200': 'border-primary-200 dark:border-primary-700',
  'bg-blue-50': 'bg-blue-50 dark:bg-blue-900/20',
  'border-blue-100': 'border-blue-100 dark:border-blue-800',
  'bg-rose-50': 'bg-rose-50 dark:bg-rose-900/20',
  'border-rose-100': 'border-rose-100 dark:border-rose-800',
  'bg-emerald-50': 'bg-emerald-50 dark:bg-emerald-900/20',
  'border-emerald-100': 'border-emerald-100 dark:border-emerald-800',
  'bg-indigo-50': 'bg-indigo-50 dark:bg-indigo-900/20',
  'border-indigo-100': 'border-indigo-100 dark:border-indigo-800',
  'bg-amber-50': 'bg-amber-50 dark:bg-amber-900/20',
  'border-amber-100': 'border-amber-100 dark:border-amber-800',
  'bg-purple-50': 'bg-purple-50 dark:bg-purple-900/20',
  'border-purple-100': 'border-purple-100 dark:border-purple-800',
  'bg-primary-200/40': 'bg-primary-200/40 dark:bg-primary-900/40',
  'bg-blue-300/30': 'bg-blue-300/30 dark:bg-blue-900/30',
  'bg-primary-50/50': 'bg-primary-50/50 dark:bg-primary-900/40',
  'from-white': 'from-white dark:from-gray-900',
  'to-white': 'to-white dark:to-gray-900',
  'bg-white/10': 'bg-white/10 dark:bg-gray-900/50',
};

files.forEach(file => {
  if (file === 'Navigation.tsx') return; 
  let content = fs.readFileSync(path.join(dir, file), 'utf-8');
  
  Object.entries(replacements).forEach(([from, to]) => {
     const escapedFrom = from.replace(/\\/g, '\\\\').replace(/[\\/.^$*+?()[\\]{}|]/g, '\\$&');
     const regex = new RegExp(`(?<![\\w\\-\\/])` + escapedFrom + `(?![\\w\\-\\/])(?!\\s*dark:)`, 'g');
     content = content.replace(regex, to);
  });
  
  fs.writeFileSync(path.join(dir, file), content);
});
console.log("Dark mode migration complete.");
