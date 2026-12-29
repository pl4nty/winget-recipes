export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Icehunter',
		repo: 'conduit',
	},
	urls: [
		'https://github.com/Icehunter/conduit/releases/download/v{version}/conduit_windows_amd64.zip',
	],
});
