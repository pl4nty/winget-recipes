export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.newcloud.cn/downloads/',
		regex: /Setup\.Screen\.Capturer\.Recorder\.v(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: [
		{
			url: 'https://www.newcloud.cn/downloads/Setup.Screen.Capturer.Recorder.v{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.newcloud.cn/downloads/Setup.Screen.Capturer.Recorder.v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
