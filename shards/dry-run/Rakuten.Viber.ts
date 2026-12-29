export default defineShard({
	strategy: async () => {
		const XMLDOC =
			'<?xml version="1.0" encoding="UTF-8"?><ClientUpdateRequest><ClientInfo><ViberVersion>22.4.1.0</ViberVersion><Is64>1</Is64></ClientInfo><SystemInfo><System>Windows</System><SystemVersion>10.0.22000</SystemVersion><Arch>x86_64</Arch></SystemInfo></ClientUpdateRequest>';
		const response = await Anthelion.ky
			.post('https://update.viber.com/viber/viber.php?function=ClientUpdate', {
				body: new URLSearchParams({ XMLDOC }),
			})
			.text();
		const {
			groups: [version],
		} = Anthelion.match(response, /<ViberVersion>([\d.]+)</);

		return {
			version,
			data: {
				links: [
					`https://download.cdn.viber.com/desktop/windows/${version.split('.').slice(0, 3).join('.')}/ViberSetup.msi`,
				],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
