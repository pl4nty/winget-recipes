const site = 'https://coeiroink.com';

// The download page lists the latest release first in its update history, and the
// Dropbox links for every release live in one of the page's Next.js chunks.
const coeiroink = (edition: 'CPU' | 'GPU') =>
	defineShard({
		strategy: async () => {
			const page = await (await fetch(`${site}/download`)).text();
			const {
				groups: [version],
			} = Anthelion.match(
				page,
				/"updateInfos":\[\{"version":"v\.(\d+(?:\.\d+)+)"/,
				'No COEIROINK version found',
			);
			const name = `COEIROINK_WIN_${edition}_v.${version}`;
			const link = new RegExp(
				`https://www\\.dropbox\\.com/[^"]+/${name.replaceAll('.', '\\.')}\\.zip\\?[^"]+`,
			);
			for (const chunk of new Set(page.match(/\/_next\/static\/chunks\/[^"]+\.js/g) ?? [])) {
				const url = (await (await fetch(`${site}${chunk}`)).text()).match(link)?.[0];
				if (url) return { version, data: { url, name } };
			}
			throw new Error(`No Dropbox link found for ${name}`);
		},
		// The nested exe is a 32-bit self-extractor for the 64-bit app.
		urls: ({ data: { url, name } }) => [
			{ url, overrides: { Architecture: 'x64' }, nestedInstallerMatches: [`${name}/${name}.exe`] },
		],
		releaseNotes: { releaseNotesUrl: `${site}/download` },
	});

export default {
	'shirowanisan.COEIROINK': coeiroink('CPU'),
	'shirowanisan.COEIROINK.GPU': coeiroink('GPU'),
};
