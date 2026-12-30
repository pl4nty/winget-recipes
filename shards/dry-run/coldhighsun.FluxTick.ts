export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'coldhighsun',
		repo: 'FluxTick',
	},
	urls: [
		'https://github.com/coldhighsun/FluxTick/releases/download/v{version}/FluxTick-v{version}-win-x64-setup.exe',
	],
});
