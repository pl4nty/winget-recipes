export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'miaotouy',
		repo: 'aio-hub',
	},
	urls: [
		'https://github.com/miaotouy/aio-hub/releases/download/v{version}/AIO.Hub_{version}_x64-setup.exe',
	],
});
