export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amnweb',
		repo: 'komogui',
	},
	urls: [
		'https://github.com/amnweb/komogui/releases/download/{github.rawTag}/KomoGUI-{version}-win64.msi',
	],
});
