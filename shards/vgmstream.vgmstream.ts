export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vgmstream',
		repo: 'vgmstream',
	},
	urls: [
		{
			url: 'https://github.com/vgmstream/vgmstream/releases/download/{github.rawTag}/vgmstream-win.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/vgmstream/vgmstream/releases/download/{github.rawTag}/vgmstream-win64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
