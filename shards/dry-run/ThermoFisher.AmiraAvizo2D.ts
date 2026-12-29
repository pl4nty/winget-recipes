export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.thermofisher.com/software-em-3d-vis/customerportal/download-center/avizo-2d-software-installers/',
		regex: /Amira-Avizo 2D (\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.amira-avizo-software.com/private/MASTERS/AmiraAvizo2D/{version}/1c32be06/AmiraAvizo2D-{version|.|}-Windows64-VC16.exe',
	],
});
