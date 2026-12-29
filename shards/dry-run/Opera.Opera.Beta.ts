export default defineShard({
	strategy: async () => {
		const body =
			'<?xml version="1.0"?><autoupdate schema-version="2.2" type="manual"><system><platform><opsys>Windows</opsys><opsys-arch>x86_64</opsys-arch><opsys-version>10</opsys-version><arch>x64</arch><package>EXE</package></platform></system><product><name>Opera beta</name><version>119.0.5497.28</version></product></autoupdate>';
		const response = await Anthelion.ky.post('https://autoupdate.opera.com/', { body }).text();
		const {
			groups: [version],
		} = Anthelion.match(response, /<file>[^]*?<version>([\d.]+)<\/version>/);

		return { version };
	},
	urls: [
		'https://get.geo.opera.com/pub/opera-beta/{version}/win/Opera_beta_{version}_Setup.exe',
		'https://get.geo.opera.com/pub/opera-beta/{version}/win/Opera_beta_{version}_Setup_x64.exe',
		'https://get.geo.opera.com/pub/opera-beta/{version}/win/Opera_beta_{version}_Setup_arm64.exe',
	],
});
