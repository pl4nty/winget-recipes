export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://aka.ms/installazurecliwindowsx64'],
		regex: /azure-cli-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: ['https://azcliprod.blob.core.windows.net/msi/azure-cli-{version}-x64.msi'],
});
