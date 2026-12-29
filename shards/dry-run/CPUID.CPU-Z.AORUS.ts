export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cpuid.com/softwares/cpu-z.html',
		regex: /cpu-z_(\d+(?:\.\d+)+)-aorus-en\.exe/i,
	},
	urls: ['https://download.cpuid.com/cpu-z/cpu-z_{version}-aorus-en.exe'],
});
