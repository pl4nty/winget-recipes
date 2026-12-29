export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://downloads.remarkable.com/latest/windows'],
		regex: /reMarkable-(\d+\.\d+\.\d+)/i,
	},
});
