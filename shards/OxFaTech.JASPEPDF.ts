export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OxFaTech',
		repo: 'JASPE-PDF-Release',
	},
	urls: [
		'https://github.com/OxFaTech/JASPE-PDF-Release/releases/download/v{version}/JASPE_PDF-{version}-x64-setup.exe',
	],
});
