export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'earendil-works',
		repo: 'pi',
	},
	urls: [
		'https://github.com/earendil-works/pi/releases/download/v{version}/pi-windows-x64.zip',
		'https://github.com/earendil-works/pi/releases/download/v{version}/pi-windows-arm64.zip',
	],
});
