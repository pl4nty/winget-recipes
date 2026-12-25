export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jcalado',
		repo: 'voxdmr-site',
	},
	urls: [
		'https://github.com/jcalado/voxdmr-site/releases/download/v{version}/VoxDMR-windows-x86_64.exe',
	],
});
