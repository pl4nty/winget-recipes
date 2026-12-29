export default defineShard({
	strategy: async () => {
		const url = 'https://download.fbackup.com/download/setup/fbsetup-full.exe';
		const { versions } = await Anthelion.komac.analyzeInstaller({ url });

		// The address always holds the newest FBackup, so stop when it is no longer version 9.
		return {
			version: Anthelion.match(versions?.product ?? '', /^(9(?:\.\d+)+)$/).groups[0],
			data: { url },
		};
	},
	urls: ({ data: { url } }) => [url],
});
