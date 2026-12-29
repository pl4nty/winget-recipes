export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.visual-3d.com/Tools/Download.aspx?file=VisualLightingSetup2020r2'],
		regex: /\/visual-lighting\/(\d+(?:\.\d+)+)\/VisualLighting[^/?]*Setup\.exe/i,
	},
});
