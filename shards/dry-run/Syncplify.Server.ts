export default defineShard({
	strategy: async () => {
		const url = 'https://dm.syncplify.com/ss-win-cli';
		const response = await fetch(url, { method: 'HEAD' });
		const {
			groups: [version],
		} = Anthelion.match(
			response.headers.get('content-disposition') ?? '',
			/filename="?ss-setup-win-x64-cli-(\d+(?:\.\d+)+)\.zip/i,
			'No Syncplify Server version found',
		);

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
	releaseNotes: ({ version }) => ({
		releaseNotesUrl: `https://blog.syncplify.com/p/syncplify-server-v${version.replaceAll('.', '')}-released`,
	}),
	replace: true,
});
