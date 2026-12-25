export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'advanced-rest-client',
		repo: 'arc-electron',
	},
	urls: [
		'https://github.com/advanced-rest-client/arc-electron/releases/download/v{version}/arc-setup.exe',
	],
});
