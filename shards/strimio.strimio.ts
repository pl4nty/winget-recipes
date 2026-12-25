export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'strimio',
		repo: 'strimio-desktop',
	},
	urls: [
		'https://github.com/strimio/strimio-desktop/releases/download/{github.rawTag}/Strimio-Setup-{version}.exe',
	],
});
