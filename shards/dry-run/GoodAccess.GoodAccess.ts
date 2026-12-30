export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://app.goodaccess.com/team-member/download/win'],
		regex: /ction\/app\/Windows\/(\d+(?:\.\d+)+)/i,
		maxRedirects: 2,
	},
});
