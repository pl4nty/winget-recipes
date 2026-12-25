export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://zalo.me/download/zalo-pc?utm=90000&client_type=windows'],
		regex: /\/ZaloSetup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://res-zaloapp-aka-jpt.zdn.vn/win/ZaloSetup-{version}.exe'],
});
