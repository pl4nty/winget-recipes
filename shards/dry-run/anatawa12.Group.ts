export default {
	'anatawa12.ALCOM': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'vrc-get',
			repo: 'vrc-get',
			method: 'api-list',
			tagRegex: /^gui-v/,
			perPage: 50,
		},
		urls: [
			'https://github.com/vrc-get/vrc-get/releases/download/{github.rawTag}/ALCOM-{version}-setup.exe',
		],
	}),
	'anatawa12.vrc-get': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'vrc-get',
			repo: 'vrc-get',
		},
		urls: [
			'https://github.com/vrc-get/vrc-get/releases/download/v{version}/x86_64-pc-windows-msvc-vrc-get.exe',
			'https://github.com/vrc-get/vrc-get/releases/download/v{version}/aarch64-pc-windows-msvc-vrc-get.exe',
		],
	}),
};
