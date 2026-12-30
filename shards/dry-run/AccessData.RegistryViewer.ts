export default defineShard({
	strategy: async () => {
		const page = (path: string) =>
			fetch(`https://www.exterro.com${path}`).then((response) => response.text());
		const {
			groups: [release],
		} = Anthelion.match(await page('/ftk-downloads'), /(\/ftk-downloads\/registry-viewer-[\d-]+)/);
		const {
			captures: { url, version },
		} = Anthelion.match(
			await page(release!),
			/(?<url>https:[^"]+\/AccessData_Registry_Viewer_(?<version>\d+(?:\.\d+)+)\.exe)/,
		);

		return { version, data: { url } };
	},
	version: { source: 'product' },
	urls: ({ data: { url } }) => [url],
});
