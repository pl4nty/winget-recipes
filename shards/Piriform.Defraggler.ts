// The version history page blocks automated clients, so the version (2.22) comes from the unversioned installer.
export default defineShard({
	strategy: async () => {
		const { installers } = await Anthelion.komac.analyzeInstaller(
			'https://download.ccleaner.com/dfsetup.exe',
		);
		const version = installers[0]?.appsAndFeaturesEntries[0]?.displayVersion;
		if (!version) throw new Error('No display version in dfsetup.exe');

		return { version };
	},
	urls: ({ version }) => [
		`https://download.ccleaner.com/dfsetup${version.replaceAll('.', '')}.exe`,
	],
	releaseNotes: { releaseNotesUrl: 'https://www.ccleaner.com/defraggler/version-history' },
});
