export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky(
			'https://www.enterprisedb.com/downloads/postgres-postgresql-downloads',
		).text();
		const row = page.split('<tr').find((part) => /^[^>]*>\s*<td[^>]*>\s*15\./.test(part));
		const [, , , , cell] = (row ?? '').split('</td>');
		const {
			groups: [id],
		} = Anthelion.match(cell ?? '', /fileid=(\d+)/);
		const response = await fetch(`https://sbp.enterprisedb.com/getfile.jsp?fileid=${id}`, {
			redirect: 'manual',
		});
		const link = response.headers.get('location') ?? '';
		const {
			groups: [version],
		} = Anthelion.match(link, /postgresql-(15\.\d+-\d+)-windows-x64\.exe/);

		return { version, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
