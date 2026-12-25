export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'evansmurithi',
		repo: 'cloak',
		assetRegex:
			/^(?:cloak-v[\w.+-]+-x86_64-pc-windows-msvc\.zip|cloak-v[\w.+-]+-i686-pc-windows-msvc\.zip)$/i,
		method: 'api-sort',
		perPage: 100,
	},
});
