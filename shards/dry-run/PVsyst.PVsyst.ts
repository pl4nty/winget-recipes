export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.pvsyst.com/download/latest'],
		regex: /PVsyst-(?<version>\d+\.\d+\.\d+)\.\d+-setup/i,
		maxRedirects: 2,
	},
});
