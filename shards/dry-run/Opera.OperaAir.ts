export default defineShard({
	strategy: async () => {
		const body =
			'<?xml version="1.0"?><autoupdate schema-version="2.2" type="manual"><system><platform><opsys>Windows</opsys><opsys-arch>x86_64</opsys-arch><opsys-version>10</opsys-version><arch>x64</arch><package>EXE</package></platform></system><product><name>Opera Air</name><version>115.0.5322.132</version></product></autoupdate>';
		const response = await Anthelion.ky.post('https://autoupdate.opera.com/', { body }).text();
		const {
			groups: [version],
		} = Anthelion.match(response, /<file>[^]*?<version>([\d.]+)<\/version>/);

		return { version };
	},
	urls: ['https://get.geo.opera.com/pub/opera_air/{version}/win/Opera_Air_{version}_Setup_x64.exe'],
});
