export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky(
			'https://learn.microsoft.com/en-us/sql/connect/odbc/windows/release-notes-odbc-sql-server-windows',
		).text();
		const section = page.slice(page.search(/<h2 id="[^"]*">\s*18\.\d/));
		const {
			groups: [version],
		} = Anthelion.match(section, /(\d+(?:\.\d+){3})/);
		const links = ['x86', 'x64', 'arm64'].flatMap((arch) => {
			const {
				groups: [link],
			} = Anthelion.match(
				section,
				new RegExp(
					`href="(https://go\\.microsoft\\.com/fwlink/[^"]*linkid=\\d+)[^"]*"[^>]*>[^<]*\\(?${arch}\\)?`,
					'i',
				),
			);
			return ['409', '407', '40a', '40c', '410', '411', '412', '416', '419', '804', '404'].map(
				(locale) => `${link}&clcid=0x${locale}`,
			);
		});

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
