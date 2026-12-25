export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sordum.org/10124/',
		regex: /<title>Folder Painter v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.sordum.org/files/download/folder-painter/FolderPainter.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sordum.org/10124/',
	},
});
