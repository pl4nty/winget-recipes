// Release tags are release-YYYYMMDD, and winget-pkgs files them as YYYY.MM.DD.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestRelease({
			owner: 'OpenRA',
			repo: 'OpenRA',
			tagRegex: /^release-/,
			sortByVersion: true,
		});
		const {
			captures: { year, month, day },
		} = Anthelion.match(
			rawTag,
			/^release-(?<year>\d{4})(?<month>\d{2})(?<day>\d{2})$/,
			`Unexpected OpenRA tag ${rawTag}`,
		);

		return { version: `${year}.${month}.${day}`, data: { rawTag } };
	},
	urls: ({ data: { rawTag } }) => [
		{
			url: `https://github.com/OpenRA/OpenRA/releases/download/${rawTag}/OpenRA-${rawTag}-x86.exe`,
			overrides: { Architecture: 'x86' },
		},
		{
			url: `https://github.com/OpenRA/OpenRA/releases/download/${rawTag}/OpenRA-${rawTag}-x64.exe`,
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: ({ data: { rawTag } }) => ({
		releaseNotesUrl: `https://github.com/OpenRA/OpenRA/releases/tag/${rawTag}`,
	}),
});
