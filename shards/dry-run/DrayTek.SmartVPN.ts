export default defineShard({
	strategy: async () => {
		const url = 'https://www.draytek.com/products/smart-vpn-client/';
		const page = await Anthelion.ky(url).text();
		const links = [/href="([^"]*Smart-VPN-Client_v[\d.]+\.zip)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /(\d+(?:\.\d+)+)/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
