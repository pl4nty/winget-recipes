export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/csv-to-pdf-converter/',
		regex: /-size:\s*\d+px;\s*line-height:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/CsvToPdf.exe'],
});
