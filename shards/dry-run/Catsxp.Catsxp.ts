export default defineShard({
	strategy: async () => {
		const body = `<?xml version="1.0" encoding="UTF-8"?><request><app appid="{485AC8F6-31A4-3283-B765-92E31A816C51}" version="132.4.12.1" ap="x64-release" /></request>`;
		const response = await Anthelion.ky
			.post('https://www.catsxp.com/api/service/Update?cup2key=:', { body })
			.text();
		const {
			groups: [version],
		} = Anthelion.match(response, /<manifest version="([\d.]+)"/);

		return { version };
	},
	urls: [
		'https://b2.catsxp.com/catsxp_update/win_x86/catsxp_installer_{version|.|_}.exe',
		'https://b2.catsxp.com/catsxp_update/win_x64/catsxp_installer_{version|.|_}.exe',
	],
});
