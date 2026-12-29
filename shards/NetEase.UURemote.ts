export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://api.nrd.nie.163.com/api/v1/release/dl/1?channel=gwqd'],
		regex: /UURemote_Setup_(\d+(?:\.\d+)+)/i,
	},
});
