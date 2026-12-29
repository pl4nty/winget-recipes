export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.iflyrec.com/download/tjzs/win'],
		regex: /iflyrec_meeting_v(\d+(?:\.\d+)+)/i,
	},
});
