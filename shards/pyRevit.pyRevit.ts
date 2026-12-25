export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pyrevitlabs',
		repo: 'pyRevit',
		tagRegex: /\+\d+$/,
	},
	urls: [
		{
			url: 'https://github.com/pyrevitlabs/pyRevit/releases/download/{github.rawTag}/pyRevit_{version}_admin_signed.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
