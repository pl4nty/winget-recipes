export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'solemnwarning',
		repo: 'rehex',
	},
	urls: [
		'https://github.com/solemnwarning/rehex/releases/download/{version}/rehex-{version}-win-setup.exe',
		'https://github.com/solemnwarning/rehex/releases/download/{version}/rehex-{version}-win-x86.zip',
		'https://github.com/solemnwarning/rehex/releases/download/{version}/rehex-{version}-win-x64.zip',
	],
});
