export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://medibangpaint.com/en/jumppaint/',
		regex: /\/static\/installer\/JumpPaint\/JumpPaintSetup-(?<version>\d+(?:\.\d+)+)-64bit\.exe/i,
	},
	urls: ['https://medibangpaint.com/static/installer/JumpPaint/JumpPaintSetup-{version}-64bit.exe'],
});
