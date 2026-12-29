function winZip(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [`https://download.winzip.com/${file}.msi`],
		state: {
			source: 'response-header',
			url: `https://download.winzip.com/${file}.msi`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'Corel.WinZip': winZip('winzip290-64'),
	'Corel.WinZip.CommandLineSupportAddOn': winZip('wzcline60-64'),
	'Corel.WinZip.SelfExtractor': winZip('wzipse40'),
};
