export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/foldersize/rss?path=/foldersize',
		regex:
			/\/foldersize\/files\/foldersize\/(\d+(?:\.\d+)+)\/FolderSize-\d+(?:\.\d+)+-x64\.msi\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/foldersize/files/foldersize/{version}/FolderSize-{version}-x86.msi/download',
		'https://sourceforge.net/projects/foldersize/files/foldersize/{version}/FolderSize-{version}-x64.msi/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'http://foldersize.sourceforge.net/changelog.html',
	},
});
