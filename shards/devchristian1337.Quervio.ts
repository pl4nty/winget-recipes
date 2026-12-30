export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devchristian1337',
		repo: 'quervio',
	},
	urls: [
		'https://github.com/devchristian1337/quervio/releases/download/v{version}/Quervio.App-win-Setup.exe',
	],
});
