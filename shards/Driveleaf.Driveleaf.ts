export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'igor-gregori',
		repo: 'driveleaf',
	},
	urls: [
		'https://github.com/igor-gregori/driveleaf/releases/download/v{version}/Driveleaf_{version}_x64-setup.exe',
	],
});
