export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'pkgconfiglite',
		file: 'pkg-config-lite-{version}_bin-win32.zip',
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/pkgconfiglite/files/{version}/pkg-config-lite-{version}_bin-win32.zip/download',
			nestedInstallerMatches: ['pkg-config.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/projects/pkgconfiglite/files/{version}/',
	},
});
