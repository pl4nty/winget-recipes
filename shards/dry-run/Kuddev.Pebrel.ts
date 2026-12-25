export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kuddev',
		repo: 'pebrel',
	},
	urls: [
		'https://github.com/Kuddev/pebrel/releases/download/v{version}/Pebrel-v{version}-windows-x64-setup.exe',
	],
});
