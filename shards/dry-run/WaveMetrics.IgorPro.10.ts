export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.wavemetrics.com/Updaters/PHP/igor10updatecheck.php?language=en&wantBeta=0',
		regex: /playVersion=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.wavemetrics.net/Downloads/Win/setupIgor10.exe'],
});
