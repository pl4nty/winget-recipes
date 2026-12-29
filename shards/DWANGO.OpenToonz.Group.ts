export default {
	'DWANGO.OpenToonz': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'opentoonz',
			repo: 'opentoonz',
		},
		urls: [
			{
				url: 'https://github.com/opentoonz/opentoonz/releases/download/{github.rawTag}/OpenToonzSetup.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	}),
	// Nightly releases are tagged nightly_<commit> and titled with their build time
	// ("2026-11-16 07:11:21 UTC"); upstream versions are that date as YYYY.MM.DD.
	'DWANGO.OpenToonz.Nightly': defineShard({
		strategy: async () => {
			const release = await Anthelion.getLatestRelease({
				owner: 'opentoonz',
				repo: 'opentoonz_nightlies',
				kind: 'prerelease',
			});
			const {
				captures: { year, month, day },
			} = Anthelion.match(
				release.title,
				/^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2}) /,
				'No dated OpenToonz nightly release found',
			);

			return { version: `${year}.${month}.${day}`, data: { release } };
		},
		urls: ({ data: { release } }) => [
			{
				url: `https://github.com/opentoonz/opentoonz_nightlies/releases/download/${release.rawTag}/OpenToonzSetup.exe`,
				overrides: { Architecture: 'x64' },
			},
		],
		releaseNotes: ({ data: { release } }) => ({
			releaseNotesUrl: `https://github.com/opentoonz/opentoonz_nightlies/releases/tag/${release.rawTag}`,
		}),
	}),
};
