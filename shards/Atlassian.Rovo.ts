const url =
	'https://update-nucleus.atlassian.com/Rovo/80c27f7ff6ac3c5d4c1763c75aa54d6b/latest/win32/x64/Rovo.msi';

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
