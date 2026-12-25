export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jvondev',
		repo: 'apposition-releases',
	},
	urls: [
		'https://github.com/jvondev/apposition-releases/releases/download/v{version}/Apposition-win-Setup.exe',
	],
});
