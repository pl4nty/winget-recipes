function baoCut(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'JimLiu',
			repo: 'baocut',
			tagRegex: /^baocut-v/,
			method: 'api-list',
			kind: 'all',
		},
		urls: [
			`https://github.com/JimLiu/baocut/releases/download/{github.rawTag}/BaoCut-{version}-win-x64-${file}setup.exe`,
		],
	});
}

export default {
	'JimLiu.BaoCut.CPU': baoCut(''),
	'JimLiu.BaoCut.Vulkan': baoCut('vulkan-'),
};
