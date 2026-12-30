const base = 'https://www.2brightsparks.com/assets/software';

// The change log page blocks CI. The unversioned installer is always the newest build, so it gives the version.
const syncBack = (file: string) =>
	defineShard({
		strategy: async () => {
			const { versions } = await Anthelion.komac.analyzeInstaller(`${base}/${file}.exe`);
			if (!versions.product) throw new Error(`No product version in ${file}.exe`);

			return { version: versions.product };
		},
		urls: ({ version }) => [`${base}/SyncBack/${file}.${version}.exe`],
		releaseNotes: { releaseNotesUrl: 'https://www.2brightsparks.com/syncback/changes.html' },
	});

export default {
	'2BrightSparks.SyncBackFree': syncBack('SyncBack_Setup'),
	'2BrightSparks.SyncBackPro': syncBack('SyncBackPro64_Setup'),
	'2BrightSparks.SyncBackSE': syncBack('SyncBackSE64_Setup'),
};
