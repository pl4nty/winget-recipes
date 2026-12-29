export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ben-burwood',
		repo: 'window',
	},
	urls: [
		'https://github.com/ben-burwood/window/releases/download/{version}/data-framer_{version}_x64-setup.exe',
	],
});
