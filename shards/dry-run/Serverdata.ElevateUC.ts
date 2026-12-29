export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://cp.serverdata.net/voice/pbx/softphonereleases/default/latest-win/elevate-uc.exe',
		'https://cp.serverdata.net/voice/pbx/softphonereleases/default/latest-win/elevate-uc-x64.msi',
	],
});
