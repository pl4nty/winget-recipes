export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PBH-BTN',
		repo: 'PeerBanHelper',
	},
	urls: [
		'https://github.com/PBH-BTN/PeerBanHelper/releases/download/v{version}/PeerBanHelper_windows-x64_{version}.exe',
		'https://github.com/PBH-BTN/PeerBanHelper/releases/download/v{version}/PeerBanHelper_windows-arm64_{version}.exe',
	],
});
