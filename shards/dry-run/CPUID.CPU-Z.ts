export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.cpuid.com/cpuid.ver',
		regex: /cpuz=(?<version>\d+\.\d+)\.(?<patch>\d+)\.\d+/i,
	},
	urls: [
		'https://download.cpuid.com/cpu-z/cpu-z_{packageVersion}-en.exe',
		'https://download.cpuid.com/cpu-z/cpu-z_{packageVersion}-cn.exe',
	],
	version: '{version}{captures.patch}',
});
