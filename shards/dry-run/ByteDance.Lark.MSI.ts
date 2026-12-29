export default defineShard({
	strategy: async () => {
		const url =
			'https://www.larksuite.com/hc/en-US/articles/360048487868-deploy-lark-by-using-msi-installer';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [
			/([^"'\s<>]*?Lark-win32_ia32-[\d._-]+-signed\.msi)/i,
			/([^"'\s<>]*?Lark-win32_x64-[\d._-]+-signed\.msi)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'display',
	},
	urls: ({ data: { links } }) => links,
});
