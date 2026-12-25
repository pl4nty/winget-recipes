export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'DirectXMesh',
		method: 'api-latest',
		assetRegex: /^(?:meshconvert\.exe|meshconvert_arm64\.exe)$/i,
	},
	version: {
		source: 'product',
	},
});
