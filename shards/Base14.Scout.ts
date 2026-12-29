export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'base-14',
		repo: 'public-apps',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^scout-v(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:scout-\d+(?:[._]\d+)*-x86_64-pc-windows-msvc\.zip|scout-\d+(?:[._]\d+)*-aarch64-pc-windows-msvc\.zip)$/i,
		perPage: 100,
	},
});
