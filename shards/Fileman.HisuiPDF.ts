export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fileman',
		repo: 'Hisui.PDF',
	},
	urls: [
		'https://github.com/fileman/Hisui.PDF/releases/download/{github.rawTag}/HisuiPDF-{version}-win-x64.msi',
		'https://github.com/fileman/Hisui.PDF/releases/download/{github.rawTag}/HisuiPDF-Setup-{version}-win-x64.exe',
	],
});
