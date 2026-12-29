function epson(id: string, file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [`https://download.epson-europe.com/pub/download/${id}/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://download.epson-europe.com/pub/download/${id}/${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'EPSON.EventManager': epson('6680', 'epson668053eu'),
	'EPSON.PrinterDriverSecuritySupportTool': epson('6728', 'epson672879eu'),
	'EPSON.ScanSmart': epson('6770', 'epson677004eu'),
};
