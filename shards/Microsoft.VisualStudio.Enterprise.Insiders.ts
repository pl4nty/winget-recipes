export default defineShard({
	strategy: async () => {
		const { info } = await fetch('https://aka.ms/vs/18/insiders/channel').then((response) =>
			response.json(),
		);
		const { url } = await fetch('https://aka.ms/vs/18/insiders/vs_Enterprise.exe', {
			method: 'HEAD',
		});

		return { version: info.buildVersion, data: { url } };
	},
	urls: ({ data: { url } }) => [{ url: url, overrides: { Architecture: 'x64' } }],
});
