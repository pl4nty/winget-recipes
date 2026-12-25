export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ConnectingApps',
		repo: 'kemforge',
	},
	urls: [
		'https://github.com/ConnectingApps/kemforge/releases/download/{github.rawTag}/kemforge.zip',
	],
});
