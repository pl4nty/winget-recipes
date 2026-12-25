export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.srcbox.net/projects/gkrellm/downloads/',
		regex: /\/gkrellm-(\d+(?:\.\d+)+)-win64-setup\.exe/i,
	},
	urls: [
		'https://www.srcbox.net/projects/gkrellm/downloads/{version}/gkrellm-{version}-win64-setup.exe',
	],
});
