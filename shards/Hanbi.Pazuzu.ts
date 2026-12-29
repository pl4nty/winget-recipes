export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller({
			url: 'https://hanbi.net/download/Pazuzu-625.exe',
		});
		if (!versions.product) throw new Error('No product version in the installer');

		return { version: versions.product.split('.').slice(0, 3).join('.') };
	},
	urls: ['https://hanbi.net/download/Pazuzu-625.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
