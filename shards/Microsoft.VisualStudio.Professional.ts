export default defineShard({
	strategy: async () => {
		const { info } = await fetch('https://aka.ms/vs/18/stable/channel').then((response) =>
			response.json(),
		);
		const { url } = await fetch('https://aka.ms/vs/18/stable/vs_Professional.exe', {
			method: 'HEAD',
		});

		return { version: info.productDisplayVersion, data: { url } };
	},
	urls: ({ data: { url } }) => [{ url: url, overrides: { Architecture: 'x64' } }],
});
