export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RakTikoo',
		repo: 'living-contract-diff',
	},
	urls: [
		'https://github.com/RakTikoo/living-contract-diff/releases/download/v{version}/lcdiff.exe',
	],
});
