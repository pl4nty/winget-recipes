export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WJZ-P',
		repo: 'BiliMaku',
	},
	urls: [
		'https://github.com/WJZ-P/BiliMaku/releases/download/v{version}/BiliMaku-v{version}-windows-x64-setup.exe',
		'https://github.com/WJZ-P/BiliMaku/releases/download/v{version}/BiliMaku-v{version}-windows-x64.msi',
	],
});
