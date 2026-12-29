export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://desktopassets.prezi.com/prezi-desktop/win/Releases/PreziClassic_6.26.0.exe'],
		regex: /PreziClassic_(\d+(?:\.\d+)+)/i,
	},
});
