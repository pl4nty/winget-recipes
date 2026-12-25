export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mlm-games',
		repo: 'imagot',
	},
	urls: ['https://github.com/mlm-games/imagot/releases/download/{version}/imagot.exe'],
});
