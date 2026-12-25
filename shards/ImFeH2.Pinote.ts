export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'imfeh2',
		repo: 'pinote',
	},
	urls: [
		'https://github.com/imfeh2/pinote/releases/download/{github.rawTag}/Pinote_{version}_x64_en-US.msi',
		'https://github.com/imfeh2/pinote/releases/download/{github.rawTag}/Pinote_{version}_x64-setup.exe',
	],
});
