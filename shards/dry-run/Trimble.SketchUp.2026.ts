export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://sketchup.trimble.com/sketchup/2026/SketchUpPro-exe'],
		regex: /SketchUp-(\d+(?:[._-]\d+)*)/i,
	},
});
