// Upstream keeps the leading "v" in PackageVersion (v2.1.0), which Anthelion strips from detected versions.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'RfidResearchGroup',
			repo: 'ChameleonUltra',
		});
		if (!/^v\d+(?:\.\d+)+$/.test(rawTag))
			throw new Error(`Unexpected ChameleonUltra tag: ${rawTag}`);

		return { version: rawTag, data: { rawTag } };
	},
	version: ({ data: { rawTag } }) => rawTag,
	urls: ({ data: { rawTag } }) => [
		`https://github.com/RfidResearchGroup/ChameleonUltra/releases/download/${rawTag}/client-windows.zip`,
	],
});
