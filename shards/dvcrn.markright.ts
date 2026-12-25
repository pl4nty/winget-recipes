export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dvcrn',
		repo: 'markright',
	},
	urls: [
		'https://github.com/dvcrn/markright/releases/download/{github.rawTag}/MarkRight_{version}_x64-setup.exe',
		'https://github.com/dvcrn/markright/releases/download/{github.rawTag}/MarkRight_{version}_x64_en-US.msi',
	],
});
