export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://desktopassets.prezi.com/pitch/win/releases/Prezi-x64-2.26.0.0.exe'],
		regex: /Prezi-x64-(\d+(?:\.\d+)+)/i,
	},
});
