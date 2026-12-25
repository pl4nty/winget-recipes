export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'axpdev-lab',
		repo: 'aeroftp',
	},
	urls: [
		'https://github.com/axpdev-lab/aeroftp/releases/download/v{version}/AeroFTP_{version}_x64-setup.exe',
		'https://github.com/axpdev-lab/aeroftp/releases/download/v{version}/AeroFTP_{version}_x64_en-US.msi',
	],
});
