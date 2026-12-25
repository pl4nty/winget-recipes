export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://pithflow.com/api/download?os=windows'],
		regex: /\/Pithflow_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
});
