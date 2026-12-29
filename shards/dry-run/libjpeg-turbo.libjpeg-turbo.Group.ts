export default {
	'libjpeg-turbo.libjpeg-turbo.GCC': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'libjpeg-turbo',
			repo: 'libjpeg-turbo',
		},
		urls: [
			'https://github.com/libjpeg-turbo/libjpeg-turbo/releases/download/{version}/libjpeg-turbo-{version}-gcc-x86.exe',
			'https://github.com/libjpeg-turbo/libjpeg-turbo/releases/download/{version}/libjpeg-turbo-{version}-gcc-x64.exe',
		],
	}),
	'libjpeg-turbo.libjpeg-turbo.VC': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'libjpeg-turbo',
			repo: 'libjpeg-turbo',
		},
		urls: [
			'https://github.com/libjpeg-turbo/libjpeg-turbo/releases/download/{version}/libjpeg-turbo-{version}-vc-x86.exe',
			'https://github.com/libjpeg-turbo/libjpeg-turbo/releases/download/{version}/libjpeg-turbo-{version}-vc-x64.exe',
			'https://github.com/libjpeg-turbo/libjpeg-turbo/releases/download/{version}/libjpeg-turbo-{version}-vc-arm64.exe',
		],
	}),
};
