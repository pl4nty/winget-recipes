export default defineShard({
	strategy: async () => {
		const body =
			'<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"><s:Body><GetVersionInfoSecureReader xmlns="http://tempuri.org/"><aOS></aOS><aCurrent_Version></aCurrent_Version><returnMsg /></GetVersionInfoSecureReader></s:Body></s:Envelope>';
		const headers = {
			'Content-Type': 'text/xml; charset=utf-8',
			SOAPAction: '"http://tempuri.org/Isr2Stammdaten/GetVersionInfoSecureReader"',
		};
		const response = await Anthelion.ky
			.post('https://shop.sia.ch/Secure_Webservice/sr2Stammdaten.svc', { body, headers })
			.text();
		const version = ['Major', 'Minor', 'Build', 'Revision']
			.map((part) => Anthelion.match(response, new RegExp(`_${part}>(\\d+)<`)).groups[0])
			.join('.');
		const {
			groups: [link],
		} = Anthelion.match(response, /<a:_Url>([^<]+)</);

		return { version, data: { links: [encodeURI(link)] } };
	},
	urls: ({ data: { links } }) => links,
});
