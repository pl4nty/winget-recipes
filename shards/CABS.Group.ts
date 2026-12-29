function cabs(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://www.scanprix.de/Setup/Setup_${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://www.scanprix.de/Setup/Setup_${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'CABS.SalesPrix': cabs('SalesPrix'),
	'CABS.ScanPrix': cabs('ScanPrix'),
};
