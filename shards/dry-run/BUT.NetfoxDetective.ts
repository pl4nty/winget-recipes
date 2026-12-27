export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://netfox.fit.vutbr.cz/Download.en.html',
		regex: /href=["']\/Downloads\/Netfox\.Detective\.(\d+(?:\.\d+)+)\.msi["']/i,
	},
	urls: ['https://netfox.fit.vutbr.cz/Downloads/Netfox.Detective.{version}.msi'],
});
