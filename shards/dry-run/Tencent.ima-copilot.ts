// The download page reads its links from this configuration service.
export default defineShard({
	strategy: async () => {
		const { value } = await Anthelion.ky
			.post('https://ima.qq.com/cgi-bin/fe_config_proxy/get_rainbow_config', {
				json: { group: 'ima-download-config', key: 'download-config' },
			})
			.json<{ value: string }>();
		const { url } = (JSON.parse(value) as { official: { win: { url: string } } }).official.win;
		const {
			groups: [version, build],
		} = Anthelion.match(url, /_(\d+(?:\.\d+)+)_(\d+)\.exe$/i);

		return { version: `${version}.${build}`, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
