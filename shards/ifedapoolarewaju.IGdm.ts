export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'igdmapps',
		repo: 'igdm',
	},
	urls: [
		'https://github.com/igdmapps/igdm/releases/download/{github.rawTag}/IGdm-Setup-{version}.exe',
	],
});
