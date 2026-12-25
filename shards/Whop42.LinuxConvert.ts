export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Whop42',
		repo: 'LinuxConvert',
	},
	urls: [
		'https://github.com/Whop42/LinuxConvert/releases/download/{github.rawTag}/LinuxConvert.exe',
	],
});
