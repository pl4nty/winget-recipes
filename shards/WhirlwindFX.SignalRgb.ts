export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://release.signalrgb.com/RELEASES',
		regex: /VortxEngine-(\d+(?:\.\d+)+)-full\.nupkg/i,
	},
	urls: ['https://release.signalrgb.com/Install_SignalRgb.exe'],
});
