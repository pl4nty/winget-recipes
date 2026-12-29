export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://salesapi.thebrain.com/?a=doDirectDownload&id=15002'],
		regex: /TheBrain-(\d+(?:\.\d+)+)/i,
	},
});
