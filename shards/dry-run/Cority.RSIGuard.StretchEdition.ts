export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.rsiguard.com/download/pkg.php?id=winse',
		regex: /RSIGuard-Install-v(\d+(?:[._]\d+)+)SB\.msi/i,
	},
	urls: ['https://www.rsiguard.com/download/pkgs/Trials/RSIGuard-Install-v{version}SB.msi'],
});
