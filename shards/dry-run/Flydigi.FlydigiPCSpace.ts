export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://api.flydigi.com/web/update/init?app_class_type=13',
		regex: /FlydigiPcSpace_setup_(\d+\.\d+\.\d+\.\d+_\d+)_Release\.exe/i,
	},
	urls: [
		{
			url: 'https://tencent-android.cdn.flydigi.com/PC/Space%20Station/FlydigiPcSpace_setup_{version}_Release.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
