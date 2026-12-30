export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://emsfs.autodesk.com/utility/adskapp/landing/files/AdskappBootstrap/Autodesk_Desktop_App_Bootstrap.exe',
	],
	state: { source: 'value', value: '{version}' },
});
