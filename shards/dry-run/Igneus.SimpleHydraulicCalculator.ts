export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.igneusinc.com/',
		regex: /\s*Hydraulic\s*Calculator\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.igneusinc.com/files/SHC_Setup.exe'],
});
