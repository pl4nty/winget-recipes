export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://raw.githubusercontent.com/microsoft/WSL/master/distributions/DistributionInfo.json',
		regex:
			/wsldistrostorage\/TheDebianProject\.DebianGNULinux_(\d+(?:\.\d+)+)_neutral___76v4gfsz19hv4\.AppxBundle/i,
	},
	urls: [
		'https://publicwsldistros.blob.core.windows.net/wsldistrostorage/TheDebianProject.DebianGNULinux_{version}_neutral___76v4gfsz19hv4.AppxBundle',
	],
});
