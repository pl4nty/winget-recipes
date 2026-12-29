export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://airtable.com/desktopAppLatestVersion/RELEASES',
		regex: /\/Airtable-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://static.airtable.com/download/win/AirtableSetup{version}.exe'],
});
