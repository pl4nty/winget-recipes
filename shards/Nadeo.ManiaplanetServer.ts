// The link to the latest server has no version; upstream uses the release date.
export default defineShard({
	strategy: async () => {
		const response = await fetch(
			'http://files.v04.maniaplanet.com/server/ManiaplanetServer_Latest.zip',
			{ method: 'HEAD' },
		);
		const size = response.headers.get('content-length');
		const modified = new Date(response.headers.get('last-modified')!);

		for (let back = 0; back < 7; back++) {
			const version = new Date(modified.getTime() - back * 86_400_000).toISOString().slice(0, 10);
			const dated = await fetch(
				`http://files.v04.maniaplanet.com/server/ManiaplanetServer_${version}.zip`,
				{ method: 'HEAD' },
			);
			if (dated.ok && dated.headers.get('content-length') === size) return { version };
		}
		throw new Error('No dated copy of the latest server');
	},
	urls: ['http://files.v04.maniaplanet.com/server/ManiaplanetServer_{version}.zip'],
});
