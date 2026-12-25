export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'michidk',
		repo: 'vscli',
	},
	urls: [
		'https://github.com/michidk/vscli/releases/download/v{version}/vscli-x86_64-pc-windows-msvc.zip',
		{
			url: 'https://github.com/michidk/vscli/releases/download/v{version}/vscli-i686-pc-windows-msvc.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['vscli-i686-pc-windows-msvc/vscli.exe'],
		},
	],
});
