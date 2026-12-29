export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lucixdev',
		repo: 'geminus',
	},
	urls: [
		'https://github.com/lucixdev/geminus/releases/download/v{version}/Geminus_{version}_x64-setup.exe',
	],
});
