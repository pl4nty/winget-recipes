export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ocaml',
		repo: 'opam',
	},
	urls: [
		'https://github.com/ocaml/opam/releases/download/{version}/opam-{version}-x86_64-windows.exe',
	],
});
