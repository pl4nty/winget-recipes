const url =
	'https://admin.univerge.blue/voice/pbx/softphonereleases/blue/latest-win/univerge-blue-connect-x64.msi';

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
	urls: [
		'https://admin.univerge.blue/voice/pbx/softphonereleases/blue/latest-win/univerge-blue-connect-ia32.msi',
		url,
	],
});
