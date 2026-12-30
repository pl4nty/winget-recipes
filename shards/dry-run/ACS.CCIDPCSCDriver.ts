export default defineShard({
	strategy: async () => {
		const url =
			'https://www.acs.com.hk/en/driver/644/walletmate-ii-boost-mobile-wallet-nfc-module-apple-vas-google-smart-tap-certified/';
		const page = await Anthelion.ky(url).text();
		const links = [/href="([^"]*acsccid-windows-installer[^"]*\.zip)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /(\d+(?:\.\d+)+)/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
