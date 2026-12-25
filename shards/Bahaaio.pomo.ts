export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bahaaio',
		repo: 'pomo',
	},
	urls: [
		'https://github.com/Bahaaio/pomo/releases/download/{github.rawTag}/pomo_Windows_arm64.zip',
		'https://github.com/Bahaaio/pomo/releases/download/{github.rawTag}/pomo_Windows_x86_64.zip',
	],
});
