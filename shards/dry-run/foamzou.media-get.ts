export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'foamzou',
		repo: 'media-get',
	},
	urls: [
		'https://github.com/foamzou/media-get/releases/download/v{version}/media-get-{version}-win.exe',
	],
});
