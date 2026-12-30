export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hrzlgnm',
		repo: 'zux',
	},
	urls: [
		'https://github.com/hrzlgnm/zux/releases/download/{github.rawTag}/zux_{version}_x64-setup.exe',
		'https://github.com/hrzlgnm/zux/releases/download/{github.rawTag}/zux_{version}_x64_en-US.msi',
	],
});
