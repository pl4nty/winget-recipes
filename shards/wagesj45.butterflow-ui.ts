export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wagesj45',
		repo: 'butterflow-ui',
	},
	urls: [
		{
			url: 'https://github.com/wagesj45/butterflow-ui/releases/download/{github.rawTag}/butterflow_ui.setup.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
