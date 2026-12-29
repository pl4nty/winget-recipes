export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'file',
	},
	redirectMatch: {
		url: ['https://aka.ms/baewinproddownload'],
		regex: /(https:.+\.exe)/i,
	},
});
