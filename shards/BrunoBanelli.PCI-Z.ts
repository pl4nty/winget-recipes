export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pci-z.com/',
		regex: /Download PCI-Z (\d+(?:\.\d+)+) \([\d.,]+ kB\)/i,
	},
	urls: ['https://www.pci-z.com/current/x64/PCI-Z.exe', 'https://www.pci-z.com/current/PCI-Z.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.pci-z.com/',
	},
});
