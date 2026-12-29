export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'adoptium',
		repo: 'temurin18-binaries',
		method: 'api-latest',
		assetRegex: /^OpenJDK18U-jre_(?:x86-32|x64)_windows_hotspot_.+\.msi$/i,
	},
});
