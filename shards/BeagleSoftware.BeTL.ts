export default defineShard({
	strategy: 'github-release',
	version: ({ version }) => version.replace(/-pre$/, ''),
	github: {
		owner: 'beaglesoftware',
		repo: 'betl',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*-pre$)/,
		assetRegex: /^BeTL-\d+(?:[._]\d+)*-Installer\.exe$/i,
		perPage: 100,
	},
});
