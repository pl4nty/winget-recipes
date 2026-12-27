export default defineShard({
	strategy: async () => {
		// The archive list on the download page names each release, newest first (2025r2, 2025, ...).
		const page = await fetch('https://www.altova.com/schemaagent/download').then((response) =>
			response.text(),
		);
		const release =
			/<option value="(?<release>(?<year>2025)(?:r(?<r>\d+))?(?:sp(?<sp>\d+))?)">/i.exec(page);
		if (!release?.groups) throw new Error('No 2025 release in the download archive');
		const {
			release: tag,
			year,
			r,
			sp,
		} = release.groups as { release: string; year: string; r?: string; sp?: string };
		const base = `https://cdn.sw.altova.com/v${tag}`;
		const name = `SchemaAgentServer${tag.replace('r', 'rel')}`;
		const urls = [
			['en', ''],
			['de', '_DE'],
			['es', '_ES'],
			['fr', '_FR'],
			['jp', '_JP'],
		].flatMap(([dir, suffix]) =>
			['', '_x64'].map((arch) => `${base}/${dir}/${name}${arch}${suffix}.exe`),
		);
		// The SchemaAgent Server MSI version has no build part: release 2025r2sp1 is 2025.02.01.
		const version = [year, r ?? '0', sp ?? '0'].map((part) => part.padStart(2, '0')).join('.');

		return { version, data: { urls } };
	},
	urls: ({ data: { urls } }) => urls,
	releaseNotes: { releaseNotesUrl: 'https://www.altova.com/support/release-notes' },
});
