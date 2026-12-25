export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'schild-report',
		repo: 'schild.report',
	},
	urls: [
		'https://github.com/schild-report/schild.report/releases/download/{github.rawTag}/schild.report.msi',
	],
});
