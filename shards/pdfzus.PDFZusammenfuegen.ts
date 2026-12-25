export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wsgtcyx',
		repo: 'PDF-zusammenfuegen-winget',
	},
	urls: [
		'https://github.com/wsgtcyx/PDF-zusammenfuegen-winget/releases/download/v{version}/PDF-Zusammenfuegen-Setup-{version}.exe',
	],
});
