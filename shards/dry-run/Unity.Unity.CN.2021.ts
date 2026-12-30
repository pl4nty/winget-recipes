export default defineShard({
	strategy: async () => {
		const { official } = await Anthelion.ky(
			'https://public-cdn.cloud.unitychina.cn/hub/prod/releases-win32.json',
		).json<{ official: { version: string; downloadUrl: string }[] }>();
		const release = official.find(({ version }) => version.startsWith('2021.'))!;

		return { version: release.version, data: { url: release.downloadUrl } };
	},
	urls: ['{data.url}'],
});
