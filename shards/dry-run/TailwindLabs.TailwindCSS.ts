export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tailwindlabs',
		repo: 'tailwindcss',
	},
	urls: [
		'https://github.com/tailwindlabs/tailwindcss/releases/download/v{version}/tailwindcss-windows-x64.exe',
	],
});
