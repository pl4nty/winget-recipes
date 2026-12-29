export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/vcf-to-csv-converter-software/',
		regex: /<\/div><b>(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/OutlookDuplicateRemover.exe'],
});
