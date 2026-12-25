export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'libjpeg-turbo',
		repo: 'libjpeg-turbo',
	},
	urls: [
		'https://github.com/libjpeg-turbo/libjpeg-turbo/releases/download/{version}/libjpeg-turbo-{version}-gcc-x86.exe',
		'https://github.com/libjpeg-turbo/libjpeg-turbo/releases/download/{version}/libjpeg-turbo-{version}-gcc-x64.exe',
	],
});
