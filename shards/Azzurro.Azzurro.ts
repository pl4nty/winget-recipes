export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jzbz',
		repo: 'azzurro',
	},
	urls: [
		'https://github.com/jzbz/azzurro/releases/download/{github.rawTag}/azzurro-{github.rawTag}-x86_64-setup.exe',
	],
});
