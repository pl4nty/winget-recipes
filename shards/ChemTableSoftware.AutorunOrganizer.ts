export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.chemtable.com/autorun-organizer.htm',
		regex: /<title>Autorun Organizer (?<version>\d+\.\d+)\b/i,
	},
	urls: ['https://files.chemtable.com/older/AO/AO{version|.|}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.chemtable.com/version-history.htm?prod_id=AutorunOrganizer',
	},
});
