export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/watermark-remover/',
		regex: /"><path\s*d="M\d+\s*\d+\.\d+c-\d+\.\d+\s*\d+-\d+\.\d+-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/PhotoStampRemover-Setup.exe'],
});
