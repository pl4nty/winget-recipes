export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WhiteTowerAI',
		repo: 'ohmygame',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/WhiteTowerAI/ohmygame/releases/download/v{version}/OhMyGame-{version}-x64.exe',
	],
});
