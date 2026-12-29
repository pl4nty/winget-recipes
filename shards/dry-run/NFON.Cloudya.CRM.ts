export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.nfon.com/en/service/downloads/',
		regex: /cloudya-(\d+(?:\.\d+)+)-crm-win-msi\.zip/i,
	},
	urls: ['https://cdn.cloudya.com/cloudya-{version}-crm-win-msi.zip'],
});
