// aka.ms/wdrt redirects to the current zip, which has no version in its URL. The package writes the installer's
// product version (3.17) with three parts (3.17.0).
export default defineShard({
	strategy: async () => {
		const { url } = await fetch('https://aka.ms/wdrt', { method: 'HEAD' });
		const { versions } = await Anthelion.komac.analyzeInstaller({
			url,
			nestedInstallerMatches: ['WindowsDeviceRecoveryToolInstaller.exe'],
		});
		if (!versions.product) throw new Error(`No product version in ${url}`);
		const parts = versions.product.split('.');
		while (parts.length < 3) parts.push('0');

		return { version: parts.join('.'), data: { url } };
	},
	urls: ({ data: { url } }) => [url],
	state: { source: 'response-header', url: 'https://aka.ms/wdrt', header: 'etag' },
	replace: true,
});
