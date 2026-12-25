export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Terminals-Origin',
		repo: 'Terminals',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/Terminals-Origin/Terminals/releases/download/{github.rawTag}/TerminalsSetup_{version}.msi',
	],
});
