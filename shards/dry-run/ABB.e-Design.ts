// The library link redirects to the current archive, whose folder changes with each release.
const link =
	'https://search.abb.com/library/Download.aspx?DocumentID=9AKK106103A3346&Action=Launch';

export default defineShard({
	strategy: async () => {
		const redirect = await fetch(link, { redirect: 'manual' });
		const location = redirect.headers.get('location');
		if (!location) throw new Error(`${link} did not redirect (${redirect.status})`);
		const { origin, pathname } = new URL(location, link);

		return { version: { source: 'display' }, data: { url: `${origin}${pathname}` } };
	},
	urls: ({ data: { url } }) => [url],
});
