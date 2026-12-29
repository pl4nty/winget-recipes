export default defineShard({
	strategy: 'github-release',
	version: ({ version }) => version.replace(/-r\d+$/, ''),
	github: {
		owner: 'Hibbiki',
		repo: 'chromium-win64',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-r\d+$)/,
		assetRegex: /^mini_installer\.exe$/i,
		perPage: 100,
	},
});
