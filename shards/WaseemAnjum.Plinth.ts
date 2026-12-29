export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fabwaseem',
		repo: 'plinth',
	},
	urls: [
		'https://github.com/fabwaseem/plinth/releases/download/v{version}/Plinth-win-x64-Setup.exe',
	],
});
