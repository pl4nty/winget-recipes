export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.diskinternals.com/cd-dvd-recovery/',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://eu.diskinternals.com/download/CD_DVD_Recovery.exe'],
});
