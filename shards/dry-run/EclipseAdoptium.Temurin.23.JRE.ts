export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'adoptium',
		repo: 'temurin23-binaries',
		method: 'api-latest',
		assetRegex: /^OpenJDK23U-jre_(?:x64|aarch64)_windows_hotspot_.+\.msi$/i,
	},
});
