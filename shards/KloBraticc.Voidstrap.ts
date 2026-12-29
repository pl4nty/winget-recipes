export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KloBraticc',
		repo: 'Voidstrap-Winget',
	},
	urls: [
		'https://github.com/KloBraticc/Voidstrap-Winget/releases/download/v{version}/Voidstrap-SelfContained.exe',
	],
});
