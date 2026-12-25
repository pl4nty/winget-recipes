export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.chemtable.com/organizer.htm',
		regex: /<title>Reg Organizer (?<version>\d+\.\d+)\b/i,
	},
	urls: ['https://files.chemtable.com/older/RO/RO{version|.|}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.chemtable.com/version-history.htm?prod_id=RegOrganizer',
	},
});
