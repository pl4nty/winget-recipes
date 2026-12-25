export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huanguan1978',
		repo: 'chacrypt',
		tagRegex: /^chapose\-v/,
		method: 'api-sort',
		assetRegex: /^(?:chapose\-windows\-x64\-\d+\.\d+\.\d+\.zip)$/i,
	},
});
