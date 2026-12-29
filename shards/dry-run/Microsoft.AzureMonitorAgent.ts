export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'display',
	},
	redirectMatch: {
		url: ['https://go.microsoft.com/fwlink/?linkid=2192409'],
		regex: /(https:.+\.msi)/i,
	},
});
