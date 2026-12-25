export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dlang',
		repo: 'visuald',
		method: 'api-sort',
		assetRegex: /^(?:VisualD\-v\d+\.\d+\.\d+\-dmd\-\d+\.\d+\.\d+\-ldc\d+\-\d+\.\d+\.\d+\.exe)$/i,
	},
});
