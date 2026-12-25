export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BiFangKNT',
		repo: 'mtga',
	},
	urls: [
		'https://github.com/BiFangKNT/mtga/releases/download/v{version}/MTGA_v{version}_windows_x64-setup.exe',
	],
});
