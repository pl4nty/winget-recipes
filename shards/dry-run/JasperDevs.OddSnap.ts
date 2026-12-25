export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jasperdevs',
		repo: 'odd-snap',
	},
	urls: [
		'https://github.com/jasperdevs/odd-snap/releases/download/v{version}/App-OddSnap-Setup-x64.exe',
		'https://github.com/jasperdevs/odd-snap/releases/download/v{version}/App-OddSnap-Setup-x86.exe',
		'https://github.com/jasperdevs/odd-snap/releases/download/v{version}/App-OddSnap-Setup-arm64.exe',
	],
});
