export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://print.endicia.com/Webpostage/resources_connect_download/EndiciaConnect.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
