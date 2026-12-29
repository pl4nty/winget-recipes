// The setup file has a version only in its display name (PstRotator 17.87).
const pstRotator = (url: string) =>
	defineShard({
		strategy: async () => {
			const { installers } = await Anthelion.komac.analyzeInstaller(url);
			const {
				groups: [version],
			} = Anthelion.match(
				installers[0]?.appsAndFeaturesEntries[0]?.displayName,
				/ (\d+(?:\.\d+)+)$/,
				`No version in the display name of ${url}`,
			);

			return { version };
		},
		urls: [url],
		replace: true,
	});

export default {
	'YO3DMU.PstRotator': pstRotator('https://pstrotator.com/ANT/PstRotator.exe'),
	'YO3DMU.PstRotatorAz': pstRotator('https://www.qsl.net/yo3dmu/ANT/PstRotatorAz.exe'),
};
