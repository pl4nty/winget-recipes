export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'ojdkbuild',
		repo: 'ojdkbuild',
		method: 'api-list',
		tagRegex: /^java-14-openjdk-/,
		perPage: 100,
		assetRegex: /^java-14-openjdk-[\d.]+-\d+\.windows\.ojdkbuild\.x86_64\.msi$/i,
	},
});
