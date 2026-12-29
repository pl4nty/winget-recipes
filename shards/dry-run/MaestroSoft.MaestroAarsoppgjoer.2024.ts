export default defineShard({
	strategy: async () => {
		const body = `<?xml version="1.0"?><soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:MUpdatesIntf-IMUpdatesInf" xmlns:ns1="urn:MUpdatesIntf"><soap:Body><urn:GetMUpdates soap:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"><ARequest xsi:type="ns1:MUpdatesRequest"><Code xsi:type="xsd:string">mas</Code><Year xsi:type="xsd:int">2024</Year></ARequest></urn:GetMUpdates></soap:Body></soap:Envelope>`;
		const response = await Anthelion.ky
			.post('https://ws.maestro.no/Customers/KaOnline.dll/soap/IMUpdatesInf', {
				body,
				headers: {
					'content-type': 'text/xml',
					SOAPAction: 'urn:MUpdatesIntf-IMUpdatesInf#GetMUpdates',
				},
			})
			.text();
		const {
			groups: [version],
		} = Anthelion.match(response, /<Versjon[^>]*>([\d.]+)</);

		return {
			version,
			data: {
				links: [
					`https://maestro-mas.s3.eu-central-1.amazonaws.com/mas${version.replaceAll('.', '')}.exe`,
				],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
