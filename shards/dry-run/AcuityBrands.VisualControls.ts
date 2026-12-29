export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.visual-3d.com/software/downloadvisualcontrols.aspx',
		regex: /Release:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.visual-3d.com/Tools/Download.aspx?file=vc-releases-production'],
});
