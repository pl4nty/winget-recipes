export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RakTikoo',
		repo: 'icslint',
	},
	urls: [
		'https://github.com/RakTikoo/icslint/releases/download/v{version}/icslint.exe',
	],
});
