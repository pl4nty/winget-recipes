export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.c-partner.com/WinGet/DocuToolbox.zip'],
		regex: /^(\d+(?:\.\d+)+)\/DocuToolbox\.zip$/i,
	},
	urls: ['https://download.c-partner.com/WinGet/{version}/DocuToolbox.zip'],
});
