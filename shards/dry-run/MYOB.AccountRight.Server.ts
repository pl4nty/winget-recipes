export default defineShard({
	strategy: async () => {
		const { items } = await Anthelion.ky
			.post('https://www.myob.com/api/product-downloads', {
				json: { locale: 'en-AU', preview: false },
			})
			.json<{
				items: Array<{ fields: { product: string; version: string; installerLink: string } }>;
			}>();
		const app = items.find(
			({ fields }) =>
				fields.product === 'AccountRight Server Edition' &&
				!fields.version.includes('AddOn Connector'),
		);
		if (!app) throw new Error('The product is not listed');

		return { version: app.fields.installerLink, data: { links: [app.fields.installerLink] } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
