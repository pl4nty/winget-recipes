export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'karmanya007',
		repo: 'Diorama',
	},
	urls: [
		'https://github.com/karmanya007/Diorama/releases/download/v{version}/Diorama_{version}_x64-setup.exe',
	],
});
