export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cortexuvula',
		repo: 'clip-ocr',
	},
	urls: [
		'https://github.com/cortexuvula/clip-ocr/releases/download/v{version}/ClipOCR_{version}_x64_en-US.msi',
	],
});
