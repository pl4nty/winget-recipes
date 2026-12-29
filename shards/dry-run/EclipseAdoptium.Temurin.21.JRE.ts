export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'adoptium',
		repo: 'temurin21-binaries',
		method: 'api-latest',
		assetRegex: /^OpenJDK21U-jre_x64_windows_hotspot_.+\.msi$/i,
	},
});
