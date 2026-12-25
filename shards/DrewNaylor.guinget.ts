export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DrewNaylor',
		repo: 'guinget',
		method: 'api-list',
		kind: 'all',
		tagRegex: /-(?:alpha|beta)$/,
	},
	urls: [
		'https://github.com/DrewNaylor/guinget/releases/download/{github.rawTag}/guinget_{github.rawTag}.exe',
	],
});
