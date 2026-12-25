export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JuanjoFuchs',
		repo: 'hwinfo-tui',
	},
	urls: [
		'https://github.com/JuanjoFuchs/hwinfo-tui/releases/download/{github.rawTag}/hwinfo-tui-{version}-windows-x64.exe',
	],
});
