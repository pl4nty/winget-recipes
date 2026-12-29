export default defineShard({
	strategy: async () => {
		const site = 'https://cangjie-lang.cn';
		const index = await Anthelion.ky(`${site}/download`).text();
		const {
			groups: [page, version],
		} = Anthelion.match(index, /LTS Version[^]*?href="(\/download\/([\d.]+))"/);
		const {
			groups: [script],
		} = Anthelion.match(
			await Anthelion.ky(`${site}${page}`).text(),
			/src="([^"]*version[^"]*\.js)"/,
		);
		const {
			groups: [path],
		} = Anthelion.match(
			await Anthelion.ky(new URL(script, site)).text(),
			new RegExp(`url:"([^"]+cangjie-sdk-windows-x64-${RegExp.escape(version)}\\.exe[^"]*)"`),
		);

		return { version, data: { links: [new URL(path, site).href] } };
	},
	urls: ({ data: { links } }) => links,
});
