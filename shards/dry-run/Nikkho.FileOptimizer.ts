export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'file',
	},
	pageMatch: {
		url: 'https://sourceforge.net/projects/nikkhokkho/rss?path=/FileOptimizer',
		regex: /\/files\/(?<path>FileOptimizer\/(?<version>[\d.]+)\/FileOptimizerSetup\.exe)/i,
	},
	urls: ['https://sourceforge.net/projects/nikkhokkho/files/{captures.path}/download'],
});
