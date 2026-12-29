export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SysSteve',
		repo: 'sysradio',
	},
	urls: [
		'https://github.com/SysSteve/sysradio/releases/download/v{version}/SysRadio_{version}_x64-setup.exe',
	],
});
