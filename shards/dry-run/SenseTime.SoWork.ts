export default defineShard({
	strategy: async () => {
		const release = await Anthelion.ky('https://platform.senseaudio.cn/api/sensetype/latest', {
			headers: { 'x-platform': 'Windows', 'x-product': 'SenseAudio' },
		}).json<{ version: string; file: Array<{ os: string; resource: string }> }>();

		return {
			version: release.version,
			data: { links: [encodeURI(release.file.find(({ os }) => os === 'Windows x64')!.resource)] },
		};
	},
	urls: ({ data: { links } }) => links,
});
