export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vybraan',
		repo: 'vygrant',
	},
	urls: [
		'https://github.com/vybraan/vygrant/releases/download/v{version}/vygrant_Windows_x86_64.zip',
		'https://github.com/vybraan/vygrant/releases/download/v{version}/vygrant_Windows_arm64.zip',
		'https://github.com/vybraan/vygrant/releases/download/v{version}/vygrant_Windows_i386.zip',
	],
});
