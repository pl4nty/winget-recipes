export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pohlcon.com/de-de/downloads',
		regex: /,\s*Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://pohlcon.com/fileadmin/crossbase/SOF/PRO/SOF_PRO_JDSD-EXPERT_%23SALL_%23AING.zip'],
});
