export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller({
			url: 'https://da-release-ehacb6gnczcma8hc.b01.azurefd.net/public/InstallDependencyAgent-Windows.exe',
		});
		if (!versions.product) throw new Error('No product version in the installer');

		return { version: versions.product.split('.').slice(0, 3).join('.') };
	},
	urls: [
		{
			url: 'https://da-release-ehacb6gnczcma8hc.b01.azurefd.net/public/InstallDependencyAgent-Windows.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
