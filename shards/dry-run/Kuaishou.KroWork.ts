export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://krowork.com/zh/index').text();
		const {
			groups: [header],
		} = Anthelion.match(page, /(https:\/\/[^\s"'<>]+\/HeroHeader[^\s"'<>]*\.js)/);
		const {
			groups: [script],
		} = Anthelion.match(await Anthelion.ky(header).text(), /"\.\/(download[^"]*\.js)"/);
		const {
			groups: [link, version],
		} = Anthelion.match(
			await Anthelion.ky(new URL(script, header)).text(),
			/(https:\/\/[^\s"'`]+\/windows-x86_64\/KroWork-(\d+(?:\.\d+)+)-setup\.exe)/,
		);

		return { version, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
