export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://ddawebsite-prod.azurewebsites.net/releases/Update.xml',
		path: 'item.0.version.0',
	},
	urls: ['https://ddawebsite-prod.azurewebsites.net/releases/DEWALT_DESIGN_ASSIST.msi'],
});
