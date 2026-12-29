export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.faststone.org/FSCaptureDetail.htm',
		regex: /">Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.faststonesoft.net/DN/FSCaptureSetup{version|.|}.exe'],
});
