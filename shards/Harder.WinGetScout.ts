export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'harder',
		repo: 'wingetscout',
	},
	urls: [
		'https://github.com/harder/wingetscout/releases/download/v{version}/wingetscout-{version}-win-x64.zip',
		'https://github.com/harder/wingetscout/releases/download/v{version}/wingetscout-{version}-win-arm64.zip',
	],
});
