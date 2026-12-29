export default defineShard({
	strategy: async () => {
		const base = 'https://download.surrealdb.com/studio/';
		const feed = await Anthelion.ky(`${base}latest.yml`).text();
		const {
			groups: [version],
		} = Anthelion.match(feed, /^version: (\S+)/m);

		return { version, data: { links: [`${base}v${version}/surrealdb-studio-${version}-x64.exe`] } };
	},
	urls: ({ data: { links } }) => links,
});
