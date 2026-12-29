export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky(
			'https://learn.microsoft.com/en-us/sql/connect/oledb/release-notes-for-oledb-driver-for-sql-server',
		).text();
		const section = page.slice(page.search(/<h2 id="[^"]*">\s*19\.\d/));
		const {
			groups: [version],
		} = Anthelion.match(section, /(\d+(?:\.\d+)+)/);
		const links = ['x86', 'x64'].flatMap((arch) => {
			const {
				groups: [link],
			} = Anthelion.match(
				section,
				new RegExp(
					`href="(https://go\\.microsoft\\.com/fwlink/[^"]*linkid=\\d+)[^"]*"[^>]*>[^<]*\\(?${arch}\\)?`,
					'i',
				),
			);
			return [
				'409',
				'405',
				'407',
				'40a',
				'40c',
				'410',
				'411',
				'412',
				'415',
				'416',
				'419',
				'41f',
				'804',
				'404',
			].map((locale) => `${link}&clcid=0x${locale}`);
		});

		return { version: `${version}.0`, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
