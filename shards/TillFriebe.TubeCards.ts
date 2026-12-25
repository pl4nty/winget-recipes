export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'friebetill',
		repo: 'TubeCards',
	},
	urls: [
		{
			url: 'https://github.com/friebetill/TubeCards/releases/download/{version}/space_{version}.msix',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
