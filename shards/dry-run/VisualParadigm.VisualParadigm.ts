export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.visual-paradigm.com/downloads/vp/Visual_Paradigm_Win64.exe'],
		regex: /vp(\d+(?:\.\d+)+)/i,
	},
});
