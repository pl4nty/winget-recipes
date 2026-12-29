export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'ojdkbuild',
		repo: 'ojdkbuild',
		method: 'api-list',
		tagRegex: /^java-13-openjdk-/,
		perPage: 100,
		assetRegex: /^java-13-openjdk-[\d.]+-\d+\.windows\.ojdkbuild\.x86_64\.msi$/i,
	},
});
