export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'armbian',
		repo: 'imager',
	},
	urls: [
		'https://github.com/armbian/imager/releases/download/v{version}/Armbian.Imager_{version}_x64-setup.exe',
		'https://github.com/armbian/imager/releases/download/v{version}/Armbian.Imager_{version}_x64_en-US.msi',
		'https://github.com/armbian/imager/releases/download/v{version}/Armbian.Imager_{version}_arm64-setup.exe',
		'https://github.com/armbian/imager/releases/download/v{version}/Armbian.Imager_{version}_arm64_en-US.msi',
	],
});
