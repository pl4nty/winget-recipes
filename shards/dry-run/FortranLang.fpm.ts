export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fortran-lang',
		repo: 'fpm',
	},
	urls: [
		'https://github.com/fortran-lang/fpm/releases/download/v{version}/fpm-{version}-windows-x86_64-gcc-14.exe',
		'https://github.com/fortran-lang/fpm/releases/download/v{version}/fpm-installer-{version}-gcc-14.exe',
	],
});
