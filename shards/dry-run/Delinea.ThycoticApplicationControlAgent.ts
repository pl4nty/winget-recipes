export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://docs.delinea.com/online-help/privilege-manager/install/sw-downloads.htm',
		regex: /Agents\/Delinea_ApplicationControlAgent_x64_(\d+(?:_\d+)+)\.msi/i,
	},
	urls: [
		'https://tmsnuget.thycotic.com/software/Agents/Delinea_ApplicationControlAgent_x64_{version}.msi',
		'https://tmsnuget.thycotic.com/software/Agents/Delinea_ApplicationControlAgent_ARM64_{version}.msi',
	],
});
