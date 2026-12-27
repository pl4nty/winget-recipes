export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BartoszCichecki',
		repo: 'LenovoLegionToolkit',
	},
	urls: [
		{
			url: 'https://github.com/BartoszCichecki/LenovoLegionToolkit/releases/download/{version}/LenovoLegionToolkitSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
