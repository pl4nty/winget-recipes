export default defineShard({
	strategy: async () => {
		const url =
			'https://cdn-hybrid-prod.hunyuan.tencent.com/Desktop/business/channels/yuanbao_9017_x64.exe';
		const { versions } = await Anthelion.komac.analyzeInstaller({ url });
		const {
			groups: [version],
		} = Anthelion.match(versions.product ?? '', /^(\d+\.\d+\.\d+)/, 'No product version');

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
