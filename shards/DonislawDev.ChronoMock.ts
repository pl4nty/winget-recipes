export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'donislawdev',
		repo: 'ChronoMock',
	},
	urls: [
		'https://github.com/donislawdev/ChronoMock/releases/download/v{version}/ChronoMock-app-win-x64.msi',
		'https://github.com/donislawdev/ChronoMock/releases/download/v{version}/ChronoMock-app-win-x64.zip',
	],
});
