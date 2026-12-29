export default defineShard({
	strategy: async () => {
		const releases = await Anthelion.ky('https://update.openmpt.org/api/v3/update/release').json<
			Record<string, { version: string; downloads: { installer: { download_url: string } } }>
		>();
		const release = Object.values(releases).sort((a, b) =>
			b.version.localeCompare(a.version, 'en', { numeric: true }),
		)[0]!;

		return {
			version: release.version,
			data: { links: [release.downloads.installer.download_url] },
		};
	},
	urls: ({ data: { links } }) => links,
});
