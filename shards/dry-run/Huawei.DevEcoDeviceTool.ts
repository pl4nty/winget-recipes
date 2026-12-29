export default defineShard({
	strategy: async () => {
		const page = (await Anthelion.ky('https://device.harmonyos.com/cn/develop/ide/').text())
			.replaceAll('&#034;', '"')
			.replaceAll('&amp;', '&');
		const {
			groups: [version],
		} = Anthelion.match(page, /devicetool-windows-tool-(\d+(?:\.\d+)+)\.zip<\/p>/);
		const {
			groups: [link],
		} = Anthelion.match(
			page,
			new RegExp(`(https:[^"' ]+/devicetool-windows-tool-${RegExp.escape(version)}\\.zip[^"' ]*)`),
		);

		return { version, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
