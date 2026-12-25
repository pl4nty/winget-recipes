export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HuiZhou12',
		repo: 'Listenary',
	},
	urls: [
		'https://github.com/HuiZhou12/Listenary/releases/download/v{version}/Listenary_{version}_release_installer.exe',
	],
});
