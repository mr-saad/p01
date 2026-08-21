/** @type {import("prettier").Config} */
const config = {
	singleQuote: false,
	trailingComma: 'none',
	printWidth: 100,
	semi: false,
	plugins: ['prettier-plugin-svelte', 'prettier-plugin-tailwindcss'],
	overrides: [{ files: '*.svelte', options: { parser: 'svelte' } }],
	tailwindStylesheet: './src/routes/global.tailwind.css'
};

export default config;
