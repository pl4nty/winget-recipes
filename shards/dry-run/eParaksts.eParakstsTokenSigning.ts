export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.eparaksts.lv/files/ep3/eparaksts-token-signing-windows.xml',
		path: 'update.0._attributes.version',
	},
	urls: ['https://www.eparaksts.lv/files/ep3/eparaksts-token-signing-{version}.msi'],
});
