export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gaozhangmin',
		repo: 'boxplayer',
	},
	urls: [
		'https://github.com/gaozhangmin/boxplayer/releases/download/v{version}/boxplayer-{version}-win-x64.exe',
		'https://github.com/gaozhangmin/boxplayer/releases/download/v{version}/boxplayer-{version}-win-arm64.exe',
	],
});
