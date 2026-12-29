export default defineShard({
	strategy: async () => {
		const apps = await Anthelion.ky(
			'https://lf3-beecdn.bytetos.com/obj/ies-fe-bee/bee_prod/biz_950/bee_prod_950_bee_publish_12983.json',
		).json<Array<{ key: string; version: string; link: string }>>();
		const app = apps.find(({ key }) => key === 'windows');
		if (!app) throw new Error('No Windows app');

		return { version: app.version.replace(/^V/i, ''), data: { links: [app.link] } };
	},
	urls: ({ data: { links } }) => links,
});
