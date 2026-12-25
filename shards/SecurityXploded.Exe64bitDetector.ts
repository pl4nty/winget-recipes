export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://securityxploded.com/exe-64bit-detector.php',
		regex: /Download EXE 64bit Detector v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://securityxploded.com/download/Exe64bitDetector.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://securityxploded.com/exe-64bit-detector.php',
	},
});
