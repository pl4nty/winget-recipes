export default defineShard({
	strategy: async () => {
		const link = (
			await Anthelion.ky
				.post(
					'https://workspace.refinitiv.com/Apps/ProductDownloadPage/GetPublicLatestPackageUrl',
					{ body: 'EIKONLIGHTWINDOWS64' },
				)
				.text()
		)
			.trim()
			.replaceAll('"', '');
		const {
			groups: [version],
		} = Anthelion.match(link, /(\d+(?:\.\d+){2,})/);

		return { version, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
