export default defineShard({
	strategy: async () => {
		const file =
			'https://www.opendesign.com/guestfiles/get?filename=ODADrawingsExplorer_QT6_vc16_amd64dll';
		const response = await fetch(`${file}.msi`, { redirect: 'manual' });
		const {
			groups: [version],
		} = Anthelion.match(response.headers.get('location') ?? '', /_(\d+(?:\.\d+)+)\.msi/);

		return { version: `${version}.0`, data: { links: [`${file}_${version}.msi`] } };
	},
	urls: ({ data: { links } }) => links,
});
