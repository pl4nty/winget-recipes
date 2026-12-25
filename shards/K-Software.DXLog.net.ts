export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://dxlog.net/sw/files/download/old/',
		regex: /href="DXLog\.net-(\d+(?:\.\d+)+)\.msi"/i,
	},
	urls: [
		{
			url: 'https://dxlog.net/sw/files/download/old/DXLog.net-{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://dxlog.net/sw/files/release_notes.txt',
	},
});
