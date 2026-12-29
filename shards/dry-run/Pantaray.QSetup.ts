export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.panta-ray.com/history.html',
		regex: /;Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.panta-ray.com/qstp.exe'],
});
