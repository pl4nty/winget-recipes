export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hsingjui',
		repo: 'pilo',
	},
	urls: [
		'https://github.com/hsingjui/pilo/releases/download/v{version}/Pilo-v{version}-windows-x64-setup.exe',
	],
});
