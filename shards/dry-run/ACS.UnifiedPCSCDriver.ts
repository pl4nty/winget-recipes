export default defineShard({
	strategy: async () => {
		const url =
			'https://www.acs.com.hk/en/driver/368/acm1252u-y3-usb-nfc-reader-module-with-detachable-antenna-board/';
		const page = await Anthelion.ky(url).text();
		const links = [/href="([^"]*acsunidrv-windows[^"]*\.zip)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /(\d+(?:\.\d+)+)/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
