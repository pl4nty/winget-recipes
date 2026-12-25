export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oliverschwendener',
		repo: 'ueli',
	},
	urls: [
		'https://github.com/oliverschwendener/ueli/releases/download/v{version}/Ueli-Setup-{version}.exe',
	],
});
