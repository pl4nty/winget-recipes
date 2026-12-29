export default defineShard({
	strategy: 'github-release',
	github: { owner: 'qwerty-fr', repo: 'qwerty-fr' },
	// The package version is the version of the MSI files (1.0.3.40), not the release tag (v0.7.3).
	version: { source: 'display' },
	urls: [
		{
			url: 'https://github.com/qwerty-fr/qwerty-fr/releases/download/{github.rawTag}/qwerty-fr_{version}_windows.zip',
			overrides: { Architecture: 'x64' },
		},
		{
			url: 'https://github.com/qwerty-fr/qwerty-fr/releases/download/{github.rawTag}/qwerty-fr_{version}_windows.zip',
			overrides: { Architecture: 'x86' },
		},
	],
});
