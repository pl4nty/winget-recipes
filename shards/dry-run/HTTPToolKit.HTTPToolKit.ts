export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'httptoolkit',
		repo: 'httptoolkit-desktop',
	},
	urls: [
		'https://github.com/httptoolkit/httptoolkit-desktop/releases/download/v{version}/HttpToolkit-{version}.exe',
	],
});
