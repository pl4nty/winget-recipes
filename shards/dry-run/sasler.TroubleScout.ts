export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sasler',
		repo: 'TroubleScout',
	},
	urls: [
		'https://github.com/sasler/TroubleScout/releases/download/v{version}/TroubleScout-v{version}-win-x64.zip',
		'https://github.com/sasler/TroubleScout/releases/download/v{version}/TroubleScout-v{version}-win-arm64.zip',
	],
});
