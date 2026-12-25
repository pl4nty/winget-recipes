export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://inmusic.to/ISCPC'],
		regex: /\/inMusic%20Software%20Center-(\d+(?:\.\d+)+)%20Setup\.exe$/i,
	},
});
