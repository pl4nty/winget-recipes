// The download link redirects to a dated upload path without the version; the version comes from the installer.
export default defineShard({
	strategy: async () => {
		const { url } = await fetch(
			'https://sillykoala.eu.org/?sdm_process_download=1&download_id=351',
			{ method: 'HEAD' },
		);
		Anthelion.match(
			url,
			/^(https:\/\/sillykoala\.eu\.org\/wp-content\/uploads\/\d{4}\/\d{2}\/ferrari-creator-setup\.exe)$/,
			`Unexpected redirect: ${url}`,
		);

		return { version: { source: 'product' }, data: { url } };
	},
	urls: ({ data: { url } }) => [{ url, overrides: { Architecture: 'x64' } }],
	state: ({ data: { url } }) => url,
	replace: true,
});
