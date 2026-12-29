export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.drawncamera.com/v1/download?src=landing'],
		regex: /DrawnCamera-(\d+(?:\.\d+)+)/i,
	},
});
