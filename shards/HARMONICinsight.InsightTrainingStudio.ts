export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HarmonicInsight',
		repo: 'cross-releases',
		method: 'api-sort',
		tagRegex: /^INMV-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/HarmonicInsight/cross-releases/releases/download/{github.rawTag}/InsightTrainingStudio_Setup_{version}.zip',
	],
});
