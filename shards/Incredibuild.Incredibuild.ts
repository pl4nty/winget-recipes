export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.incredibuild.com/site-landing/download-docs-center',
		regex:
			/downloads\.incredibuild\.com\/incredibuild(?<version>\d+\.\d+\.\d+)_(?<build>\d+)-cmd\.exe/i,
	},
	urls: [
		{
			url: 'https://downloads.incredibuild.com/incredibuild{version}_{captures.build}-cmd.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.incredibuild.com/windows/release-notes',
	},
});
