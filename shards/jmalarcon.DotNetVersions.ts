export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jmalarcon',
		repo: 'DotNetVersions',
	},
	urls: [
		'https://github.com/jmalarcon/DotNetVersions/releases/download/{github.rawTag}/DotNetVersions.zip',
	],
});
