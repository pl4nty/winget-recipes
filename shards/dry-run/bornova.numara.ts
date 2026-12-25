export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bornova',
		repo: 'numara-calculator',
	},
	urls: [
		'https://github.com/bornova/numara-calculator/releases/download/v{version}/Numara-{version}-x64.exe',
		'https://github.com/bornova/numara-calculator/releases/download/v{version}/Numara-{version}-arm64.exe',
	],
});
