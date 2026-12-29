export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ultrapico.com/ExpressoDownload.htm',
		regex: /href="ExpressoSetup-(?<version>\d+(?:\.\d+)+)\.msi"/i,
	},
	urls: [
		{
			url: 'https://ultrapico.com/ExpressoSetup-{version}.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
