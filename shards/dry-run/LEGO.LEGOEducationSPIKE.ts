export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://education.lego.com/page-data/en-us/downloads/spike-app/software/page-data.json',
		path: 'result.pageContext.page.spots.0.items.0.software.language.0.version',
	},
	urls: ['https://assets.education.lego.com/_/downloads/SPIKE_APP_3_Win10__{version}_Global.msi'],
});
