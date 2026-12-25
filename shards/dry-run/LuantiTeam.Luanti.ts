export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'luanti-org',
		repo: 'luanti',
	},
	urls: [
		'https://github.com/luanti-org/luanti/releases/download/{version}/luanti-{version}-win32.zip',
		'https://github.com/luanti-org/luanti/releases/download/{version}/luanti-{version}-win64.zip',
	],
});
