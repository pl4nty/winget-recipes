export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marler8997',
		repo: 'msvcup',
	},
	urls: [
		'https://github.com/marler8997/msvcup/releases/download/v{version}/msvcup-x86_64-windows.zip',
		'https://github.com/marler8997/msvcup/releases/download/v{version}/msvcup-aarch64-windows.zip',
		'https://github.com/marler8997/msvcup/releases/download/v{version}/msvcup-x86-windows.zip',
	],
});
