export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Boof2015',
		repo: 'astra',
	},
	urls: [
		'https://github.com/Boof2015/astra/releases/download/v{version}/Astra.Setup.{version}.Windows.exe',
	],
});
