export default defineShard({
	strategy: 'xml',
	version: '{version}.0',
	xml: {
		url: 'https://www.gadwin.com/download/version_info.xml',
		path: 'Version_info.0.Product.0._attributes.version',
	},
	urls: [
		'https://www.gadwin.com/download/PrintScreenPro{version|.|}_Win32.msi',
		'https://www.gadwin.com/download/PrintScreenPro{version|.|}_Win64.msi',
	],
});
