export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ThePacielloGroup',
		repo: 'CCAe',
	},
	urls: [
		'https://github.com/ThePacielloGroup/CCAe/releases/download/v{version}/CCA-Setup-x64-{version}.exe',
		'https://github.com/ThePacielloGroup/CCAe/releases/download/v{version}/CCA-Setup-{version}.msi',
		'https://github.com/ThePacielloGroup/CCAe/releases/download/v{version}/CCA-Portable-x64-{version}.exe',
	],
});
