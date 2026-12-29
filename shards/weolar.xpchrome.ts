export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'weolar',
		repo: 'xpchrome',
	},
	urls: [
		{
			url: 'https://github.com/weolar/xpchrome/releases/download/{github.rawTag}/M115xp.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
