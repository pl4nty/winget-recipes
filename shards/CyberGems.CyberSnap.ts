export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CyberGems',
		repo: 'CyberSnap',
	},
	urls: [
		'https://github.com/CyberGems/CyberSnap/releases/download/v{version}/CyberSnap-Setup-v{version}.exe',
	],
});
