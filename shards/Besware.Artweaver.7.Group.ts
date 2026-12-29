// The 7.x link names no version, and the changelog is ahead of the Free installer, so read the installer.
function artweaver(page: string) {
	const installer = {
		url: `https://www.artweaver.de/direct/${page}.exe`,
		overrides: { Architecture: 'x64' as const },
	};
	return defineShard({
		strategy: async () => {
			const { versions } = await Anthelion.komac.analyzeInstaller(installer);
			if (!versions.product) throw new Error('No product version in the Artweaver installer');

			return { version: versions.product };
		},
		urls: [installer],
		replace: true,
		releaseNotes: { releaseNotesUrl: 'https://www.artweaver.de/en/changelog' },
	});
}

export default {
	'Besware.Artweaver.7.Free': artweaver('Artweaver7x'),
	'Besware.Artweaver.7.Plus': artweaver('ArtweaverPlus7x'),
};
