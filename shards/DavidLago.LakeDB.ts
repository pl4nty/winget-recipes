export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DavLagoHern',
		repo: 'LakeDB',
	},
	urls: [
		'https://github.com/DavLagoHern/LakeDB/releases/download/{github.rawTag}/LakeDB-{version}-win-x64-setup.exe',
	],
});
