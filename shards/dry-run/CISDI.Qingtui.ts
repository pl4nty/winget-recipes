export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://web.qingtui.com/team/update?ab=qt&client=win'],
		regex: /QingtuiSetup_prod_v(\d+(?:\.\d+)+)/i,
	},
});
