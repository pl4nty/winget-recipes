export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oop7',
		repo: 'rhashsum',
		method: 'api-sort',
		assetRegex: /^rust-hash-sum_.*_(x64_en-US\.msi|x64-setup\.exe)$/i,
	},
	version: {
		source: 'display',
	},
});
