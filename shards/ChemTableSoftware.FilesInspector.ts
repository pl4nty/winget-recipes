export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.chemtable.com/files-inspector.htm',
		regex: /<title>Files Inspector (?<version>\d+\.\d+)\b/i,
	},
	urls: ['https://files.chemtable.com/older/FI/FI{version|.|}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.chemtable.com/version-history.htm?prod_id=FilesInspector',
	},
});
