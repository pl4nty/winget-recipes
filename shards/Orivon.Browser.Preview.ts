export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OrivonBrowser',
		repo: 'orivon-mvp',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/OrivonBrowser/orivon-mvp/releases/download/v{version}/Orivon-Setup-{version}-x64.exe',
	],
});
