export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ais7896-hue',
		repo: 'KyteView',
	},
	urls: [
		'https://github.com/ais7896-hue/KyteView/releases/download/v{version}/KyteView_Setup_{version}.exe',
	],
});
