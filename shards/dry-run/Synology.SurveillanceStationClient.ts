export default defineShard({
	strategy: 'json',
	version: {
		source: 'product',
	},
	json: {
		url: 'https://utyautoupdate.synology.com/getUpdate/SurveillanceStationClient?os=windows&bits=64&include_beta=false',
		path: 'installer.url',
	},
	urls: ['installer.url'],
});
