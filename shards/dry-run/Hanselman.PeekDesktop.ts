export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shanselman',
		repo: 'PeekDesktop',
	},
	urls: [
		'https://github.com/shanselman/PeekDesktop/releases/download/v{version}/PeekDesktop-v{version}-win-x64.zip',
		'https://github.com/shanselman/PeekDesktop/releases/download/v{version}/PeekDesktop-v{version}-win-arm64.zip',
	],
});
