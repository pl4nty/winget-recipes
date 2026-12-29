const url = 'https://dl1.wl-std.ir/Indi%20Necha%20Setup.exe';

// The installer has a two-part product version (1.0), and winget-pkgs uses four parts (1.0.0.0).
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		if (!versions.product) throw new Error('No product version in the installer');
		const parts = versions.product.split('.');

		return { version: [...parts, '0', '0', '0'].slice(0, Math.max(4, parts.length)).join('.') };
	},
	urls: [{ url, overrides: { Architecture: 'x64' } }],
	state: { source: 'response-header', url, header: 'last-modified' },
	replace: true,
});
