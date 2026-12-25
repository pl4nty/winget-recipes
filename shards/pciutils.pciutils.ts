export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://mj.ucw.cz/download/linux/pci/windows/',
		regex: /href=["']pciutils-(\d+(?:\.\d+)+)-win\.zip["']/i,
	},
	urls: ['https://mj.ucw.cz/download/linux/pci/windows/pciutils-{version}-win.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://mj.ucw.cz/sw/pciutils/',
	},
});
