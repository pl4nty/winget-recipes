export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HarmonicInsight',
		repo: 'cross-releases',
		method: 'api-sort',
		tagRegex: /^INPY-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/HarmonicInsight/cross-releases/releases/download/{github.rawTag}/InsightPy_Setup_{version}.zip',
	],
});
