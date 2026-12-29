export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.littlegreenbutton.com/downloads/',
		regex: /download\.littlegreenbutton\.com\/lgbsetup-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://download.littlegreenbutton.com/lgbsetup-{version}.msi'],
});
