export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HarmonicInsight',
		repo: 'cross-releases',
		method: 'api-sort',
		tagRegex: /^INST-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/HarmonicInsight/cross-releases/releases/download/{github.rawTag}/InsightDocTranslator_Setup_{version}.zip',
	],
});
