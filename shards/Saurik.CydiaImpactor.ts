export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://cydia.saurik.com/api/latest/2'],
		regex: /\/Impactor_(\d+(?:\.\d+)+)\.zip$/i,
	},
});
