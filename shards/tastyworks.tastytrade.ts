export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://tastytrade.com/page-data/desktop-platform/page-data.json',
		path: 'result.pageContext.globalSettings.tastyworksSoftware.desktopVersion',
	},
	urls: ['https://download.tastytrade.com/desktop-2.x.x/{version}/tastytrade-{version}.msi'],
});
