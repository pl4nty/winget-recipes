export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://developer.nvidia.com/cuda-downloads.json',
		regex: /local_installers\/cuda_(\d+(?:\.\d+)+)\.1_windows_x86_64\.exe/i,
	},
	urls: [
		'https://developer.download.nvidia.com/compute/cuda/{version}.1/local_installers/cuda_{version}.1_windows_x86_64.exe',
	],
});
