export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tesseract-ocr',
		repo: 'tesseract',
		method: 'api-sort',
		assetRegex: /^tesseract-ocr-w64-setup-.*\.exe$/i,
	},
});
