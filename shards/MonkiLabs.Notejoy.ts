export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://s3.amazonaws.com/notejoy/clients/RELEASES',
		regex: /Notejoy-(\d+(?:\.\d+)+)-full\.nupkg/i,
	},
	urls: [
		{
			url: 'https://s3.amazonaws.com/notejoy/clients/notejoy_win32_x64_{version}_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://s3.amazonaws.com/notejoy/clients/notejoy_win32_ia32_{version}_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
