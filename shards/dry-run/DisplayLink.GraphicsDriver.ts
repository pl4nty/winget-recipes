export default defineShard({
	strategy: async () => {
		const url =
			'https://www.synaptics.com/products/displaylink-usb-graphics-software-windows-msiinf-123?filetype=msi';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [
			/([^"'\s<>]*?DisplayLink%\d+USB%\d+Graphics%\d+Software%\d+for%\d+Windows[\d._-]+-MSI\.zip)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'display',
	},
	urls: ({ data: { links } }) => links,
});
