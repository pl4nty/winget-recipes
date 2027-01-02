export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://files.gamebanana.com/mods/vs_whitty_v690.zip'],
		regex: /vs_whitty_v(\d+)/i,
	},
});
