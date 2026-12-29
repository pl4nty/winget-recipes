export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'concord-net',
		repo: 'FlClash',
		method: 'api-latest',
		assetRegex:
			/^(?:FlClash-[\d.]+-windows-amd64-setup\.exe|FlClash-[\d.]+-windows-arm64-setup\.exe)$/i,
	},
});
