export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www3.corsair.com/software/CUE_V5/public/modules/windows/packages/cuepkg-metadata.json',
		path: 'packages.0.version',
	},
	urls: [
		'https://www3.corsair.com/software/CUE_V5/public/modules/windows/installer/Install%20iCUE.exe',
	],
});
