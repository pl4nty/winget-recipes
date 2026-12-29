export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WellWells',
		repo: 'yobi',
	},
	urls: [
		'https://github.com/WellWells/yobi/releases/download/v{version}/Yobi-{version}-win-x64-Setup.exe',
	],
});
