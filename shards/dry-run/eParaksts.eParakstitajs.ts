export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.eparaksts.lv/files/ep3updates/eparakstitajs3-update-win64.xml',
		path: 'update.0._attributes.version',
	},
	urls: ['https://www.eparaksts.lv/files/ep3updates/eparakstitajs3-win64-{version}.msi'],
});
