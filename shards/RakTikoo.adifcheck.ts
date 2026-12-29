export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RakTikoo',
		repo: 'adifcheck',
	},
	urls: [
		'https://github.com/RakTikoo/adifcheck/releases/download/v{version}/adifcheck.exe',
	],
});
