export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'momocrackcorp',
		repo: 'janus-windows',
	},
	urls: [
		{
			url: 'https://github.com/momocrackcorp/janus-windows/releases/download/v{version}/Janus.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
