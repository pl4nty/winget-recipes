export default defineShard({
	strategy: async () => {
		const feed = await Anthelion.ky('https://cdn.xsplit.com/updater/manual/update.aiu').text();
		const {
			groups: [version],
		} = Anthelion.match(feed, /ProductVersion = ([\d.]+)/);
		const {
			groups: [link],
		} = Anthelion.match(feed, /URL = (\S+)\.exe/);

		return { version, data: { links: [`${link}.msi`] } };
	},
	urls: ({ data: { links } }) => links,
});
