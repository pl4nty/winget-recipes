export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Devi766',
		repo: 'Diodos',
	},
	urls: [
		'https://github.com/Devi766/Diodos/releases/download/v{version}/Diodos_{version}_windows-x64-installer.exe',
	],
});
