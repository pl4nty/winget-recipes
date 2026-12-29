export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.intellisms.co.uk/sms-solutions/downloads/',
		regex: /\s*-\s*Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.intellisms.co.uk/downloads/IntelliSMSOutlookAddin.msi'],
});
