export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mlm-games',
		repo: 'velodown',
	},
	urls: [
		'https://github.com/mlm-games/velodown/releases/download/v{version}/velodown_{version}_x64-setup.exe',
	],
});
