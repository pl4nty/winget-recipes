export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LenovoLegionToolkit-Team',
		repo: 'LenovoLegionToolkit',
	},
	urls: [
		{
			url: 'https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit/releases/download/v{version}/LenovoLegionToolkitSetup-v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
