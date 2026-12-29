// The installer's own version resource stays at 3.2.8, so the version comes from the file name the latest link redirects to.
export default defineShard({
	strategy: async () => {
		const response = await fetch('https://dl.myviewboard.com/latest?64', { redirect: 'manual' });
		await response.body?.cancel();
		const url = response.headers.get('location') ?? '';
		const {
			captures: { version },
		} = Anthelion.match(
			url,
			/^https:\/\/store2\.myviewboard\.com\/uploads\/myViewBoardV3\/myViewBoardV3_(?<version>\d+\.\d+\.\d+)(?:\.\d+)?_x64\.exe$/,
			`Unexpected redirect: ${url}`,
		);

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [{ url, overrides: { Architecture: 'x86' } }],
});
