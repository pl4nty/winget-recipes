export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dmde.com/download.html',
		regex:
			/href=["']\/download\/dmde-(?<file>(?<major>\d+)-(?<minor>\d+)-(?<patch>\d+)-(?<build>\d+))-win64-gui\.zip["']/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}',
	urls: [
		{
			url: 'https://dmde.com/download/dmde-{captures.file}-win32-gui.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://dmde.com/download/dmde-{captures.file}-win64-gui.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://dmde.com/changelog.html#:~:text={packageVersion}.{captures.build}',
	},
	replace: true,
});
