export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://topazlabs.com/d/photo/latest/win/full'],
		regex: /ploy\/TopazPhotoAI\/(\d+(?:\.\d+)+)/i,
	},
});
