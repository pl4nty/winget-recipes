function qube(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'dagaza',
			repo: 'Qube',
		},
		urls: [
			`https://github.com/dagaza/Qube/releases/download/v{version}/Qube-{version}-${file}Setup.exe`,
		],
	});
}

export default {
	'dagaza.Qube': qube(''),
	'dagaza.Qube.Vulkan': qube('vulkan-'),
};
