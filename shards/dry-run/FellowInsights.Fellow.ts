export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://fellow.app/desktop/download/win32/latest/'],
		regex: /desktop\/(\d+(?:\.\d+)+)/i,
	},
});
