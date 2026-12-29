export default defineShard({
	strategy: async () => {
		const body =
			'<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"><s:Body><getMainVersion xmlns="http://tempuri.org/" /></s:Body></s:Envelope>';
		const response = await Anthelion.ky
			.post('https://isl-services.info/miete/VersionService.asmx', {
				body,
				headers: {
					'content-type': 'text/xml; charset=utf-8',
					SOAPAction: 'http://tempuri.org/getMainVersion',
				},
			})
			.text();
		const {
			groups: [version],
		} = Anthelion.match(response, /<VersionString64>([\d.]+)</);
		const {
			groups: [link],
		} = Anthelion.match(response, /<Path64>([^<]+)</);

		return { version, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
