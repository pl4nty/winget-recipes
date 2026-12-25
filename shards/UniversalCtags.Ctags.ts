export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'universal-ctags',
		repo: 'ctags-win32',
	},
	urls: [
		'https://github.com/universal-ctags/ctags-win32/releases/download/v{version}/ctags-v{version}-x86.zip',
		'https://github.com/universal-ctags/ctags-win32/releases/download/v{version}/ctags-v{version}-clang-x64.zip',
	],
});
