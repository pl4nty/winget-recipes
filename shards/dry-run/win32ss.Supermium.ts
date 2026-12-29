export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'win32ss',
		repo: 'supermium',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^(?:supermium_\d+_32_setup\.exe|supermium_\d+_64_setup_win10_\d+\.exe)$/i,
	},
});
