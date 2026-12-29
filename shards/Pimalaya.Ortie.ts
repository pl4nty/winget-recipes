export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pimalaya',
		repo: 'ortie',
	},
	urls: [
		'https://github.com/pimalaya/ortie/releases/download/v{version}/ortie.x86_64-windows.zip',
	],
});
