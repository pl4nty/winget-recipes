export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.visual-paradigm.com/download/community.jsp',
		regex: /">Version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.visual-paradigm.com/downloads/vpce/Visual_Paradigm_CE_Win64.exe'],
});
