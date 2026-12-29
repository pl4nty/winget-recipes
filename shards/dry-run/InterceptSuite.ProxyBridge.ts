export default defineShard({
	strategy: 'github-release',
	version: ({ version }) => version.replace(/_Windows$/, ''),
	github: {
		owner: 'InterceptSuite',
		repo: 'ProxyBridge',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*_Windows$)/,
		assetRegex: /^ProxyBridge-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
