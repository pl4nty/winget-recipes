export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'soymadip',
		repo: 'quikrun',
	},
	urls: [
		'https://github.com/soymadip/quikrun/releases/download/v{version}/quikrun-windows-amd64.exe',
	],
});
