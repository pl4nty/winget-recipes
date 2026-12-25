export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'luapp',
		repo: 'Covid-19-cases-overview',
	},
	urls: [
		'https://github.com/luapp/Covid-19-cases-overview/releases/download/{github.rawTag}/Covid-19.Setup.{version}.exe',
	],
});
