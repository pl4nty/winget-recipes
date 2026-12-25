export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lines-of-codes',
		repo: 'QSMSharp',
	},
	urls: [
		'https://github.com/lines-of-codes/QSMSharp/releases/download/{github.rawTag}/QSMWindows-x64-{version}.exe',
	],
});
