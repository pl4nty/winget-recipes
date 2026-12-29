// The unversioned installer's file version (1.34.0.84) gives the package version (1.34.84) and the name of the
// versioned copy of the same installer (spsetup134.exe).
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(
			'https://download.ccleaner.com/spsetup.exe',
		);
		const {
			groups: [major, minor, build],
		} = Anthelion.match(
			versions.file,
			/^(\d+)\.(\d+)\.\d+\.(\d+)$/,
			'No file version in spsetup.exe',
		);

		return { version: `${major}.${minor}.${build}`, data: { major, minor } };
	},
	urls: ({ data: { major, minor } }) => [
		{
			url: `https://download.ccleaner.com/spsetup${major}${minor}.exe`,
			overrides: { Architecture: 'neutral' },
		},
	],
});
