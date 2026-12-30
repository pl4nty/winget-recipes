export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'ojdkbuild',
		repo: 'ojdkbuild',
		method: 'api-list',
		tagRegex: /^java-11-openjdk-/,
		perPage: 100,
		assetRegex: /^java-11-openjdk-jre-[\d.]+-\d+\.windows\.ojdkbuild\.x86_64\.msi$/i,
	},
});
