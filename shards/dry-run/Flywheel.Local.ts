export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://cdn.localwp.com/stable/latest/windows'],
		regex: /local[._-]v?(\d+(?:\.\d+)+)[._-]windows\.exe/i,
	},
});
