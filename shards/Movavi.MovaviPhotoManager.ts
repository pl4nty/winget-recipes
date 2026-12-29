export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller({
			url: 'https://cs18.movavi.com/dl/MovaviPhotoManagerSetup_x64.exe',
		});
		if (!versions.product) throw new Error('No product version in the installer');

		return { version: versions.product.split('.').slice(0, 3).join('.') };
	},
	urls: ['https://cs18.movavi.com/dl/MovaviPhotoManagerSetup_x64.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://img.movavi.com/changelog/photomanager/en_us/changelog',
	},
});
