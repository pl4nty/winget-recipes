export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'manisandro',
		repo: 'gImageReader',
	},
	urls: [
		'https://github.com/manisandro/gImageReader/releases/download/v{version}/gImageReader_{version}_qt6_x86_64.exe',
	],
});
