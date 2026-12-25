export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ltmroberthk915',
		repo: 'markpilot',
		method: 'api-sort',
		tagRegex: /^v(?=\d+\.\d+\.\d+$)/,
	},
	urls: [
		{
			url: 'https://github.com/ltmroberthk915/markpilot/releases/download/v{version}/markpilot-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
