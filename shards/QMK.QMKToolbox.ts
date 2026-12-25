export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qmk',
		repo: 'qmk_toolbox',
	},
	urls: [
		{
			url: 'https://github.com/qmk/qmk_toolbox/releases/download/{github.rawTag}/qmk_toolbox_install.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
