export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arnoac',
		repo: 'cleanup-releases',
	},
	urls: [
		'https://github.com/arnoac/cleanup-releases/releases/download/v{version}/CleanUp_{version}_x64-setup.exe',
	],
});
