export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'adoptium',
		repo: 'temurin20-binaries',
		method: 'api-latest',
		assetRegex: /^OpenJDK20U-jdk_x64_windows_hotspot_.+\.msi$/i,
	},
});
