// Release tags (Beta2, Beta-4, Hare) do not carry the version, so it is read
// from the installer asset name (HARE-Setup-1.0.0-beta.4.exe). Releases are
// marked as prereleases, so all releases are considered.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'Ravitz-Computers',
			repo: 'HARE',
			kind: 'all',
		});

		const installer = release.urls().find((url) => /\/HARE-Setup-[^/]+\.exe$/i.test(url));
		const {
			captures: { version },
		} = Anthelion.match(
			installer,
			/\/HARE-Setup-(?<version>\d[^/]*)\.exe$/i,
			'No HARE setup asset found',
		);

		return { version, data: { installer, release } };
	},
	urls: ({ data: { installer } }) => [installer!],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'Ravitz-Computers',
		repo: 'HARE',
		tag: release.rawTag,
	}),
});
