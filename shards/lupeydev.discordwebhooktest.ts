export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'Lupeydev',
		repo: 'Discord-Webhook-Test',
		method: 'api-list',
		tagRegex: /^Main/,
		assetRegex: /^Discord-Webhook-Test\.exe$/,
	},
});
