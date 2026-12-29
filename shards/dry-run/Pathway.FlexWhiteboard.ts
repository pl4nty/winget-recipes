export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.hovercam.com/support/faq',
		regex: /\s*d="M\d+,\d+\.\d+c-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://hovercam-softwares.s3.us-west-1.amazonaws.com/FlexWhiteboard.msi'],
});
