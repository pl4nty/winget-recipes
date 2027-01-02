export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.thermofisher.com/software-em-3d-vis/customerportal/download-center/amira-avizo-3d-installers/',
		regex: /Amira-Avizo 3D (\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.amira-avizo-software.com/private/MASTERS/AmiraAvizo3D/{version}/f151ef96/AmiraAvizo3D-{version|.|}-Windows64-VC16.exe',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.thermofisher.com/us/en/home/electron-microscopy/products/software-em-3d-vis/3d-visualization-analysis-software/whats-new.html',
	},
});
