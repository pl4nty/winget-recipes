export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://content.lansweeper.com/lsagent-windows/'],
		regex: /LsAgent-windows_(\d+(?:\.\d+)+)/i,
	},
});
