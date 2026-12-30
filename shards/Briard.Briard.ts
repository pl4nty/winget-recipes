export default defineShard({
	strategy: async () => {
		const url = 'https://get.briard.io/briard-setup.exe';
		const { versions } = await Anthelion.komac.analyzeInstaller({ url });
		if (!versions.product) throw new Error('The installer has no product version');

		return { version: versions.product.replace(/^v/, '') };
	},
	state: { source: 'value', value: '{version}' },
	urls: ['https://get.briard.io/briard-setup.exe'],
});
