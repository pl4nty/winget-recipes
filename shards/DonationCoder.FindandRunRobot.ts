const url =
	'https://www.donationcoder.com/Software/Mouser/findrun/downloads/FindAndRunRobotSetup.exe';

// The setup file has a version only in its display name (Find+Run Robot 2.239.03).
export default defineShard({
	strategy: async () => {
		const { installers } = await Anthelion.komac.analyzeInstaller(url);
		const {
			groups: [version],
		} = Anthelion.match(
			installers[0]?.appsAndFeaturesEntries[0]?.displayName,
			/ (\d+(?:\.\d+)+)$/,
			'No version in the display name',
		);

		return { version };
	},
	urls: [url],
	replace: true,
});
