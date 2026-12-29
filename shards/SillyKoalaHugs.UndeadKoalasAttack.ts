// The download link redirects to a dated upload path without the version. The installer reports 1.0,
// while the downloads page lists the release as v1.0.0 like upstream, so the version comes from that page.
export default defineShard({
	strategy: async () => {
		const page = await fetch('https://sillykoala.eu.org/downloads-for-undead-koalas-attack/').then(
			(response) => response.text(),
		);
		const {
			captures: { version },
		} = Anthelion.match(
			page,
			/<tr><td>v(?<version>\d+(?:\.\d+)+)<\/td>/,
			'No Undead Koalas Attack release on the downloads page',
		);
		const { url } = await fetch(
			'https://sillykoala.eu.org/?sdm_process_download=1&download_id=604',
			{ method: 'HEAD' },
		);
		Anthelion.match(
			url,
			/^(https:\/\/sillykoala\.eu\.org\/wp-content\/uploads\/\d{4}\/\d{2}\/undead-koalas-attack-setup\.exe)$/,
			`Unexpected redirect: ${url}`,
		);

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [{ url, overrides: { Architecture: 'x64' } }],
});
