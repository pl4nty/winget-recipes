export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://downloads.iqm2.com/',
		regex: /MinuteTraq_(?<version>\d+(?:_\d+)+)_(?<build>\d+)_Full\.msi/i,
	},
	urls: ['https://downloads.iqm2.com/Downloads/MinuteTraq_{version}_{captures.build}_Full.msi'],
});
