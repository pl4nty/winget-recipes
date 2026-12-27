export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.trikker.be/en/web-version-windows'],
		regex: /\/Installeer_Trikker_V(\d+(?:\.\d+)+)_\(Offline\)\.zip$/i,
	},
});
