export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Saturate',
		repo: 'ridgeline',
		method: 'api-sort',
		assetRegex: /^Ridgeline_\d+(?:\.\d+)+_(?:x64|arm64)(?:-setup\.exe|_en-US\.msi)$/i,
	},
});
