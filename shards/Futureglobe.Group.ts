function futureglobe(folder: string, file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://buildserver.futureglobe.de/${folder}/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://buildserver.futureglobe.de/${folder}/${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'Futureglobe.ActiveChart': futureglobe('ActiveChart', 'ActiveChartSetup'),
	'Futureglobe.Dashy': futureglobe('Dashy', 'DashySetup'),
	'Futureglobe.Gibu': futureglobe('Gibu', 'GibuSetup'),
	'Futureglobe.NorthReader': futureglobe('NorthReader', 'NorthReaderSetup'),
};
