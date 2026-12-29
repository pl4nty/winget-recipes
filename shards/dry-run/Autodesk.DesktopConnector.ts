export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://up.autodesk.com/2017/CDX/OFFL-UPDATER-V3.xml',
		path: 'UpdateInformation.0.Constants.0.Constant.0._attributes.Value',
	},
	urls: [
		'https://up.autodesk.com/2017/CDX/AB4AADCC-F890-4B4F-A7A6-B0FBD2386796/DesktopConnector-x64-{version}.exe',
	],
});
