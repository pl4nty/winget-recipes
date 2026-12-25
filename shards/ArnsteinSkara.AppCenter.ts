export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RaZiel-no',
		repo: 'AppCenter',
	},
	urls: [
		'https://github.com/RaZiel-no/AppCenter/releases/download/{github.rawTag}/AppCenter-{version}-Setup.exe',
	],
});
