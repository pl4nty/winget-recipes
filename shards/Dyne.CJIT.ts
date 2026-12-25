export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dyne',
		repo: 'cjit',
		method: 'api-sort',
		assetRegex: /^(?:cjit\.exe|CJIT_install\.exe)$/i,
	},
});
