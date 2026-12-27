export default defineShard({
	strategy: async () => {
		const { data } = (await fetch(
			'https://www.maicong.cn/mc/client/findByPage?page=second_client_driver',
		).then((response) => response.json())) as { data: { driver: { content: string }[] } };
		const { download_url: url } = JSON.parse(data.driver[1]!.content) as { download_url: string };
		return { version: { source: 'product' }, data: { url } };
	},
	urls: ({ data: { url } }) => [{ url, nestedInstallerMatches: ['installer.exe'] }],
});
