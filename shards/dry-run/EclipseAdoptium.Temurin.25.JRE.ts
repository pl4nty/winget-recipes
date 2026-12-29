export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'adoptium',
		repo: 'temurin25-binaries',
		method: 'api-latest',
		assetRegex: /^OpenJDK25U-jre_x64_windows_hotspot_.+\.msi$/i,
	},
});
