export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://files.launcher.truckersmp.com/truckersmp-launcher/win/x64/RELEASES',
		regex: /TruckersMP-(\d+(?:\.\d+)+)-full\.nupkg/i,
	},
	urls: ['https://files.launcher.truckersmp.com/truckersmp-launcher/win/x64/TruckersMP-Setup.exe'],
	replace: true,
});
