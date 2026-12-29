export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://swupdate.sparklabs.com/appcast/win/release/viscosity/',
		path: 'update.0.app.0.info.0._attributes.version',
	},
	urls: ['update.0.app.0.info.0._attributes.updateUrl'],
});
