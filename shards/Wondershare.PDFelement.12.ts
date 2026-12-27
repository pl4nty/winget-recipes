// The what's new page only lists 12.0.0. The update API lists every version, some without an installer.
export default defineShard({
	strategy: async () => {
		const xml = await fetch(
			'https://cbs.wondershare.com/go.php?m=upgrade_info&pid=5239&version=12.0.0',
		).then((response) => response.text());
		const versions = [
			...new Set([...xml.matchAll(/<Version>(12(?:\.\d+)+)</g)].map(([, v]) => v!)),
		];
		for (const version of versions.sort((a, b) => Anthelion.compareVersions(b, a))) {
			const urls = ['_64bit', ''].map(
				(arch) =>
					`https://download.wondershare.com/cbs_down/pdfelement-pro${arch}_${version}_full5239.exe`,
			);
			const { ok } = await fetch(urls[0]!, { method: 'HEAD' });
			if (ok) return { version, data: { urls } };
		}
		throw new Error('No PDFelement 12 installer found');
	},
	urls: ({ data: { urls } }) => [
		{ url: urls[0]!, overrides: { Architecture: 'x64' } },
		{ url: urls[1]!, overrides: { Architecture: 'x86' } },
	],
	releaseNotes: {
		releaseNotesUrl: 'https://pdf.wondershare.com/whats-new.html',
	},
});
