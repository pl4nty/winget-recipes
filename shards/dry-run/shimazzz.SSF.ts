// The vendor reuses one release tag (`PreviewVer`) and adds SSF_PreviewVer_R<n>.zip assets; winget versions are 0.<n>.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getReleaseByTag({
			owner: 'shimazzz',
			repo: 'SEGASaturnEmulator-SSF',
			tag: 'PreviewVer',
		});
		const latest = release.assets
			.map((asset) => ({ asset, revision: /^SSF_PreviewVer_R(\d+)\.zip$/.exec(asset.name)?.[1] }))
			.filter(
				(entry): entry is { asset: (typeof release.assets)[number]; revision: string } =>
					entry.revision !== undefined,
			)
			.sort((a, b) => Number(a.revision) - Number(b.revision))
			.at(-1);
		if (!latest) throw new Error('No SSF_PreviewVer_R<n>.zip asset on the PreviewVer release');

		return { version: `0.${latest.revision}`, data: { latest } };
	},
	urls: ({ data: { latest } }) => [
		{ url: latest.asset.browser_download_url, overrides: { Architecture: 'x64' } },
	],
});
