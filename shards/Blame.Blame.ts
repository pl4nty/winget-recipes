export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rchrp',
		repo: 'Blame',
	},
	urls: [
		'https://github.com/rchrp/Blame/releases/download/v{version}/blame-win-x64.exe',
	],
});
