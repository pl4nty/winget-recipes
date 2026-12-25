export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mod-0-dev',
		repo: 'DevProfile',
	},
	urls: [
		'https://github.com/mod-0-dev/DevProfile/releases/download/v{version}/DevProfile-{version}-win-x64.zip',
		'https://github.com/mod-0-dev/DevProfile/releases/download/v{version}/DevProfile-{version}-win-arm64.zip',
	],
});
