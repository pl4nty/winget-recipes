export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cpuid.com/softwares/cpu-z.html',
		regex: /cpu-z\/cpu-z_(\d+(?:\.\d+)+)-asr-en\.exe/i,
	},
	urls: ['https://download.cpuid.com/cpu-z/cpu-z_{version}-asr-en.exe'],
});
