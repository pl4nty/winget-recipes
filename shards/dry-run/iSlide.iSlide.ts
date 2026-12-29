export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.islide.cc/download/package/exe'],
		regex: /iSlide-(\d+(?:\.\d+)+)/i,
	},
});
