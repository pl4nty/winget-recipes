export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jasperdevs',
		repo: 'odd-snap',
	},
	urls: [
		'https://github.com/jasperdevs/odd-snap/releases/download/v{version}/Yoink-win-x64.zip',
		'https://github.com/jasperdevs/odd-snap/releases/download/v{version}/Yoink-win-x86.zip',
		'https://github.com/jasperdevs/odd-snap/releases/download/v{version}/Yoink-win-arm64.zip',
	],
});
