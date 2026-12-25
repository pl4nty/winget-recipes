export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'haga-rak',
		repo: 'fluxzy.core',
	},
	urls: [
		'https://github.com/haga-rak/fluxzy.core/releases/download/{github.rawTag}/fluxzy-cli-{version}-win-x64.zip',
		'https://github.com/haga-rak/fluxzy.core/releases/download/{github.rawTag}/fluxzy-cli-{version}-win-x86.zip',
		'https://github.com/haga-rak/fluxzy.core/releases/download/{github.rawTag}/fluxzy-cli-{version}-win-arm64.zip',
	],
});
