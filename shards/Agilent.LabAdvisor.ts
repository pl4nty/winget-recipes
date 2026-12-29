export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://labadvisor.pl29.agilent.com/latest'],
		regex: /\/files\/la\/(?<version>\d+(?:\.\d+)+)\/AgilentLabAdvisor\.msi/i,
	},
	urls: [
		{
			url: 'https://update.pl29.agilent.com/files/la/{version}/AgilentLabAdvisor.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
