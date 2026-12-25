export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'beagleeditor',
		repo: 'legacy',
	},
	urls: [
		{
			url: 'https://github.com/beagleeditor/legacy/releases/download/v{version}/BeagleEditor-{version}-Installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
