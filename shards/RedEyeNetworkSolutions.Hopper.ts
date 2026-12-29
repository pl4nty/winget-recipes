const base = 'https://download.redeyenetworks.com/hopper/releases';

// The vendor site blocks automated clients, but its download host has a "latest" folder with a copy of the newest installer.
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(
			`${base}/latest/Hopper-win-x64-setup.exe`,
		);
		if (!versions.product) throw new Error('No product version in the latest Hopper installer');

		return { version: versions.product };
	},
	urls: ({ version }) => [`${base}/${version}/Hopper-win-x64-setup.exe`],
});
