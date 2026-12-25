export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wrenchware',
		repo: 'forecast-center',
	},
	urls: [
		'https://github.com/wrenchware/forecast-center/releases/download/v{version}/ForecastCenter-Setup-{version}-x64.exe',
	],
});
