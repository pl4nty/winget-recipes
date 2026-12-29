const base = 'https://download.keytos.io/keytos-connect/main/Windows/KeytosConnect';

// The vendor publishes no version list. The latest MSI is also published under versioned file names, with three parts.
export default defineShard({
	strategy: async () => {
		const { installers } = await Anthelion.komac.analyzeInstaller(`${base}.msi`);
		const {
			groups: [version],
		} = Anthelion.match(
			installers[0]?.appsAndFeaturesEntries[0]?.displayVersion,
			/^(\d+\.\d+\.\d+)/,
			`No display version in ${base}.msi`,
		);

		return { version };
	},
	urls: [`${base}-{version}.msi`, `${base}-arm64-{version}.msi`],
});
