export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://raw.githubusercontent.com/microsoft/WSL/master/distributions/DistributionInfo.json',
		regex: /KaliLinux_(\d+(?:\.\d+)+)\.AppxBundle/i,
	},
	urls: ['https://wslstorestorage.blob.core.windows.net/wslblob/KaliLinux_{version}.AppxBundle'],
});
