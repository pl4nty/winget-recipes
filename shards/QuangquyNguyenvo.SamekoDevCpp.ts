export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QuangquyNguyenvo',
		repo: 'Sameko-Dev-CPP',
	},
	urls: [
		'https://github.com/QuangquyNguyenvo/Sameko-Dev-CPP/releases/download/v{version}/sameko-dev-cpp-setup-{version}.exe',
	],
});
