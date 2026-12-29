// meganz/MEGAsync tags each platform separately (v6.7.0.3_Win, _OSX, _Linux), so pick the
// latest Windows release. MEGA only serves the installers from unversioned mega.nz URLs.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'meganz',
			repo: 'MEGAsync',
			tagRegex: /_Win$/,
		});

		return { version: release.version, data: { release } };
	},
	urls: [
		{ url: 'https://mega.nz/MEGAsyncSetup32.exe', overrides: { Architecture: 'x86' } },
		{ url: 'https://mega.nz/MEGAsyncSetup64.exe', overrides: { Architecture: 'x64' } },
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'meganz',
		repo: 'MEGAsync',
		tag: release.rawTag,
	}),
});
