export default defineShard({
	strategy: async () => {
		const api =
			'https://apps.datev.de/myupdates/api/amr/download-portal-api/v1/download/ddc1adec-4b1e-4581-b5b0-504fe0d68fd2/download-link';
		const start = await fetch('https://apps.datev.de/myupdates/api/csrf', {
			headers: { 'x-requested-with': 'dcal' },
		});
		const cookies = start.headers.getSetCookie().map((cookie) => cookie.split(';')[0]!);
		const token = cookies.find((cookie) => cookie.startsWith('XSRF-TOKEN='))?.slice(11) ?? '';
		const { url } = await Anthelion.ky(api, {
			headers: { cookie: cookies.join('; '), 'x-requested-with': 'dcal', 'x-xsrf-token': token },
		}).json<{ url: string }>();

		return { version: url, data: { links: [url] } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
