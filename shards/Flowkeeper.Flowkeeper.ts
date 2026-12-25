export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flowkeeper-org',
		repo: 'fk-desktop',
	},
	urls: [
		{
			url: 'https://github.com/flowkeeper-org/fk-desktop/releases/download/{github.rawTag}/flowkeeper-{version}-windows-2022-nuitka-installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
