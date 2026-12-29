export default defineShard({
	strategy: async () => {
		const {
			groups: [name],
		} = Anthelion.match(
			await Anthelion.ky(
				'https://www.backup4all.com/updatecheck/AAAA-BBBB-CCCC-DDDD-EEEE-FFFF-B4A9-3333',
			).text(),
			/(b4asetup-9\.exe)/i,
		);
		const url = `https://download.backup4all.com/download/setup/${name}`;
		const { installers } = await Anthelion.komac.analyzeInstaller(url);
		const found = installers
			.flatMap(({ appsAndFeaturesEntries }) => appsAndFeaturesEntries)
			.find(({ displayVersion }) => displayVersion)?.displayVersion;
		const {
			groups: [version],
		} = Anthelion.match(found, /^(\d+\.\d+\.\d+)/, `No version in ${url}`);

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
