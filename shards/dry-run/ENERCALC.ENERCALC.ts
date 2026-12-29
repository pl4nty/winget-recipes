export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://enercalc.com/users/',
		regex: /\s*Build\s*-&gt;\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://install.enercalc.com/ECSEL20_SETUP.EXE'],
});
