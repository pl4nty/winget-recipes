export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://risen3d.drdteam.org/downloads/risen3d/',
		regex: /r3dv(\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: ['https://risen3d.drdteam.org/downloads/risen3d/r3dv{version}-setup.exe'],
});
