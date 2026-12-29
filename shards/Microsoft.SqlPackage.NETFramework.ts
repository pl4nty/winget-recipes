const url = 'https://go.microsoft.com/fwlink/?linkid=2379707';

export default defineShard({
	strategy: async () => {
		const { installers } = await Anthelion.komac.analyzeInstaller(url);
		const found = installers
			.flatMap(({ appsAndFeaturesEntries }) => appsAndFeaturesEntries)
			.find(({ displayVersion }) => displayVersion)?.displayVersion;
		const {
			groups: [version],
		} = Anthelion.match(found, /^(\d+\.\d+\.\d+)/, `No version in ${url}`);

		return { version, data: { url } };
	},
	urls: [url],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
