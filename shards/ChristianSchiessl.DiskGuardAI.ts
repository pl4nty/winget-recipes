export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://diskguard.netlify.app/',
		regex: /download\/DiskGuardAI-Setup-(\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: ['https://diskguard.netlify.app/download/DiskGuardAI-Setup-{version}-x64.exe'],
});
