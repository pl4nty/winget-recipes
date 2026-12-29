export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'picguard',
		repo: 'picguard',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:picguard-\d+(?:[._]\d+)*-windows-x64-en-US\.msi|picguard-\d+(?:[._]\d+)*-windows-x64-zh-CN\.msi)$/i,
		perPage: 100,
	},
});
