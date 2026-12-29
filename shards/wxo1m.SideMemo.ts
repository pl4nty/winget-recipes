export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wxo1m',
		repo: 'SideMemo',
	},
	urls: [
		'https://github.com/wxo1m/SideMemo/releases/download/v{version}/SideMemo-Setup.exe',
	],
});
