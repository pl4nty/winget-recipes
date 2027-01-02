export default defineShard({
	strategy: async () => {
		const url =
			'https://www.onespan.com/cybersecurity/resources/digipass-plug-eid-middleware-windows';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [/([^"'\s<>]*?DIGIPASS_Plugin\d+_Setup\.zip)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) =>
		links.map((url) => ({ url, nestedInstallerMatches: ['DigiPassPlugin-*-Setup.exe'] })),
});
