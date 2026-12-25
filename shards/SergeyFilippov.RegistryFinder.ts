export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://registry-finder.com/',
		regex: /bin\/(?<build>\d+(?:\.\d+)+)\/RegistryFinderSetup(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://registry-finder.com/bin/{captures.build}/RegistryFinder.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://registry-finder.com/bin/{captures.build}/RegistryFinder64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://registry-finder.com/bin/{captures.build}/RegistryFinderSetup{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://registry-finder.com/version_history.html',
	},
});
