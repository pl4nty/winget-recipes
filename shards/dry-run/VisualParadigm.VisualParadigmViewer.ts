export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.visual-paradigm.com/download/viewer.jsp',
		regex: /">Version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.visual-paradigm.com/downloads/vpviewer/Visual_Paradigm_Project_Viewer_Win64.exe',
	],
});
