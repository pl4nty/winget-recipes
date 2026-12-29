export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://admin.univerge.blue/voice/pbx/softphonereleases/blue/latest-win/univerge-blue-connect-ia32.msi',
		'https://admin.univerge.blue/voice/pbx/softphonereleases/blue/latest-win/univerge-blue-connect-x64.msi',
	],
});
