// The download link redirects twice, to a path named by date and file id, not the version; the version comes from the installer.
export default defineShard({
	strategy: async () => {
		const response = await fetch('https://www.samsung.com/global/download/SamsungDeXWin/', {
			headers: { Range: 'bytes=0-0' },
		});
		await response.body?.cancel();
		const { url } = response;
		Anthelion.match(
			url,
			/^(https:\/\/downloadcenter\.samsung\.com\/content\/SW\/\d{6}\/\d+\/SamsungDeXSetupWin\.exe)$/,
			`Unexpected redirect: ${url}`,
		);

		return { version: { source: 'product' }, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
	state: ({ data: { url } }) => url,
	replace: true,
});
