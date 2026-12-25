export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/QAInsights/achu/releases/latest/download/latest.yml',
	},
	version: {
		source: 'product',
	},
	releaseNotes: {
		source: 'github',
		owner: 'QAInsights',
		repo: 'achu',
		tag: 'v{version}',
	},
});
