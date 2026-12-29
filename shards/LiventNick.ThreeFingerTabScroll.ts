export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LiventNick',
		repo: 'ThreeFingerTabScroll',
	},
	urls: [
		'https://github.com/LiventNick/ThreeFingerTabScroll/releases/download/v{version}/ThreeFingerTabScroll-Installer.exe',
	],
});
