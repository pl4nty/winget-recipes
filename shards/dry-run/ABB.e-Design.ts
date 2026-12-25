// ABB's library link redirects to the current archive (its directory hash changes per release);
// the version is only in the nested installer's file name, read from the zip's central directory.
const link =
	'https://search.abb.com/library/Download.aspx?DocumentID=9AKK106103A3346&Action=Launch';

export default defineShard({
	strategy: async () => {
		const redirect = await fetch(link, { redirect: 'manual' });
		const location = redirect.headers.get('location');
		if (!location) throw new Error(`${link} did not redirect (${redirect.status})`);
		const target = new URL(location, link);
		const url = `${target.origin}${target.pathname}`;

		const response = await fetch(url, { headers: { Range: 'bytes=-65536' } });
		if (!response.ok) throw new Error(`GET ${url} returned ${response.status}`);
		const directory = new TextDecoder('latin1').decode(await response.arrayBuffer());
		const version = /e-design_setup-(\d+(?:\.\d+)+)\.S\d+\.exe/i.exec(directory)?.[1];
		if (!version) throw new Error('No versioned e-Design installer in the archive directory');

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
