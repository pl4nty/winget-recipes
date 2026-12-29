export default defineShard({
	strategy: async () => {
		const date = new Date().toISOString().slice(0, 10).replaceAll('-', '');
		const link = `https://static.frdic.com/pkg/eudic_win.exe?t=${date}`;

		return { version: link, data: { links: [link] } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
