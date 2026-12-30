const article = (id: string) =>
	Anthelion.ky(`https://mimecastsupport.zendesk.com/api/v2/help_center/en-us/articles/${id}.json`)
		.json<{ article: { body: string } }>()
		.then(({ article }) => article.body.replaceAll('&amp;', '&'));

export default defineShard({
	strategy: async () => {
		const [install, downloads] = await Promise.all([
			article('33859996801043'),
			article('36587212390291'),
		]);
		const link = (bits: string) =>
			new RegExp(
				`Mimecast for Outlook</.*?href="([^"]+)"[^>]*>(?:<[^>]+>)*\\s*${bits}-bit`,
				's',
			).exec(downloads.replaceAll(/<(?!a |\/)[^>]*>/g, ''))![1]!;

		return {
			version: /Mimecast Plugin \(such as v([\d.]+)\)/.exec(install)![1]!,
			data: { links: [link('32'), link('64')] },
		};
	},
	urls: ({ data: { links } }) => links,
});
