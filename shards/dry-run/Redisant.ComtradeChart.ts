export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'comtrade-chart-assistant',
	},
	urls: [
		'https://github.com/chenjing1294/comtrade-chart-assistant/releases/download/v{version}/ComtradeChart-{version}-windows.zip',
	],
});
