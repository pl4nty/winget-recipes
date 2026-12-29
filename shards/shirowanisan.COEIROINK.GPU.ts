// The download page lists the latest release first in its update history, and the
// Dropbox links for every release live in one of the page's Next.js chunks.
export default defineShard({
	strategy: async () => {
		const page = await (await fetch('https://coeiroink.com/download')).text();
		const {
			captures: { version },
		} = Anthelion.match(
			page,
			/"updateInfos":\[\{"version":"v\.(?<version>\d+(?:\.\d+)+)"/,
			'No COEIROINK version found',
		);
		const name = `COEIROINK_WIN_GPU_v.${version}`;
		const link = new RegExp(
			`https://www\\.dropbox\\.com/[^"]+/${name.replaceAll('.', '\\.')}\\.zip\\?[^"]+`,
		);
		const chunks = [...new Set(page.match(/\/_next\/static\/chunks\/[^"]+\.js/g) ?? [])];
		let url: string | undefined;
		for (const chunk of chunks) {
			url = (await (await fetch(`https://coeiroink.com${chunk}`)).text()).match(link)?.[0];
			if (url) break;
		}
		if (!url) throw new Error(`No Dropbox link found for ${name}`);

		// The nested exe is a 32-bit self-extractor for the 64-bit app.
		return { version, data: { url, name } };
	},
	urls: ({ data: { url, name } }) => [
		{
			url,
			overrides: { Architecture: 'x64' as const },
			nestedInstallerMatches: [`${name}/${name}.exe`],
		},
	],
	releaseNotes: { releaseNotesUrl: 'https://coeiroink.com/download' },
});
