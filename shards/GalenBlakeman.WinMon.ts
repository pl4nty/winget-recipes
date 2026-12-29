export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'galenblakeman',
		repo: 'WinMon',
	},
	urls: [
		'https://github.com/galenblakeman/WinMon/releases/download/v{version}/WinMon-{version}-Setup-x64.exe',
	],
});
