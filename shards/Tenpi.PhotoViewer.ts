export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moebytes',
		repo: 'Pic-Display',
	},
	urls: [
		'https://github.com/Moebytes/Pic-Display/releases/download/v{version}/Photo-Viewer-Setup-{version}.exe',
	],
});
