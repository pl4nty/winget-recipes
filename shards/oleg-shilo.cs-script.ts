export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oleg-shilo',
		repo: 'cs-script',
	},
	urls: [
		{
			url: 'https://github.com/oleg-shilo/cs-script/releases/download/v{version}/cs-script.win.v{version}.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
