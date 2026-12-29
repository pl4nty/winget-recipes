export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller({
			url: 'https://cache-download.real.com/free/windows/installer/player/rp25/T25ENFI/RealPlayer.exe',
		});
		if (!versions.product) throw new Error('No product version in the installer');

		return { version: versions.product.split('.').slice(0, 3).join('.') };
	},
	urls: [
		'https://cache-download.real.com/free/windows/installer/player/rp25/T25ENFI/RealPlayer.exe',
	],
});
