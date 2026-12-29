export default {
	// The home page links the current installer page, and that page links the
	// installer file, whose path carries the full version with the build number.
	'Project64.Project64': defineShard({
		strategy: async () => {
			const home = await fetch('https://www.pj64-emu.com/').then((response) => response.text());
			const {
				groups: [installerPage],
			} = Anthelion.match(
				home,
				/href="(\/download\/project64-[\d-]+-installer)"/,
				'No Project64 installer page found',
			);
			const page = await fetch(`https://www.pj64-emu.com${installerPage}`).then((response) =>
				response.text(),
			);
			const {
				captures: { path, version },
			} = Anthelion.match(
				page,
				/href="(?<path>\/file\/setup-project64-(?<version>\d+(?:-\d+)+)-[0-9a-f]+\/)"/,
				'No Project64 installer found',
			);

			return { version: version.replaceAll('-', '.'), data: { path } };
		},
		urls: ({ data: { path } }) => [`https://www.pj64-emu.com${path}`],
		releaseNotes: {
			releaseNotesUrl: 'https://github.com/project64/project64/blob/develop/Docs/CHANGELOG.md',
		},
	}),
	'Project64.Project64.Dev': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.pj64-emu.com/nightly-builds',
			regex:
				/\/file\/setup-project64-dev-(?<a>\d+)-(?<b>\d+)-(?<c>\d+)-(?<d>\d+)-(?<hash>[0-9a-f]+)\//i,
		},
		version: '{captures.a}.{captures.b}.{captures.c}.{captures.d}',
		urls: [
			'https://www.pj64-emu.com/file/setup-project64-dev-{captures.a}-{captures.b}-{captures.c}-{captures.d}-{captures.hash}/',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.pj64-emu.com/nightly-builds',
		},
	}),
};
