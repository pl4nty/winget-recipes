export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://cp.serverdata.net/Voice/Pbx/SoftPhoneReleases/Ascend/Latest-Win/ascend-uc-ia32.msi',
		'https://cp.serverdata.net/Voice/Pbx/SoftPhoneReleases/Ascend/Latest-Win/ascend-uc-x64.msi',
	],
});
