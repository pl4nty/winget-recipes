export default defineShard({
	strategy: async () => {
		const { staticjs } = await Anthelion.ky(
			'https://params.wps.com/api/map/web/newwpsapk?pttoken=newwinpackages',
		).json<{ staticjs: { website: { wpsnewpackages: { downloads: string } } } }>();
		const packages = JSON.parse(
			Buffer.from(staticjs.website.wpsnewpackages.downloads, 'base64').toString(),
		) as Record<string, { downloadurl: string }>;
		const link = packages['500.1001']!.downloadurl;
		const {
			groups: [version],
		} = Anthelion.match(link, /(\d+(?:\.\d+){2,})/);

		return { version, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
