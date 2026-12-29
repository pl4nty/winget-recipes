export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://aka.ms/baewinproddownload'],
		regex: /(https:.+\.exe)/i,
	},
});
