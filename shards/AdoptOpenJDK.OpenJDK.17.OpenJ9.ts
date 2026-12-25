export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AdoptOpenJDK',
		repo: 'openjdk17-binaries',
		method: 'api-list',
		kind: 'prerelease',
		assetRegex: /^OpenJDK-jdk_x64_windows_openj9_[\d-]+\.msi$/i,
	},
	version: {
		source: 'display',
	},
});
