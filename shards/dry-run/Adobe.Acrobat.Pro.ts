export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://rdc.adobe.io/reader/products?lang=en&site=enterprise&os=Windows%2011&api_key=dc-get-adobereader-cdn',
		path: 'products.reader.0.version',
	},
	urls: [
		'https://trials.adobe.com/AdobeProducts/APRO/Acrobat_HelpX/win32/Acrobat_DC_Web_x64_WWMUI.zip',
	],
});
