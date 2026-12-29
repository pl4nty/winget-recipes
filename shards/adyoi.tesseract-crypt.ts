export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adyoi',
		repo: 'tesseract-crypt',
	},
	urls: [
		'https://github.com/adyoi/tesseract-crypt/releases/download/v{version}/tesseract-crypt-{version}-windows-x64-setup.exe',
		'https://github.com/adyoi/tesseract-crypt/releases/download/v{version}/tesseract-crypt-{version}-windows-x86-setup.exe',
	],
});
