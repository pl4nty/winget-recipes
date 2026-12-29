// Tags are Release_<major><minor> (Release_421 is 4.21); the installer name carries a date and build number.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'lordmulder',
			repo: 'LameXP',
			useLatestEndpoint: true,
			assetRegex: /^LameXP\.\d+-\d+-\d+\.Release-Static\.Build-\d+\.exe$/i,
		});
		const {
			captures: { major, minor },
		} = Anthelion.match(
			release.rawTag,
			/^Release_(?<major>\d)(?<minor>\d+)$/,
			`Unexpected LameXP tag ${release.rawTag}`,
		);

		return { version: `${major}.${minor}`, data: { release } };
	},
	urls: ({ data: { release } }) => release.urls(),
});
