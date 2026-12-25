export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marticliment',
		repo: 'UniGetUI',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 100,
	},
	urls: [
		'https://github.com/marticliment/UniGetUI/releases/download/{github.rawTag}/UniGetUI.Installer.exe',
		'https://github.com/marticliment/UniGetUI/releases/download/{github.rawTag}/UniGetUI.Installer.exe',
	],
});
