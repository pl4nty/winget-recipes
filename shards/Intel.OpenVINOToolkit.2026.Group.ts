function openVINOToolkit(minor: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://storage.openvinotoolkit.org/filetree.json',
			regex: new RegExp(String.raw`openvino_toolkit_(2026\.${minor}\.0\.\d+)\.msix`, 'i'),
		},
		urls: [
			'https://storage.openvinotoolkit.org/repositories/openvino/winget/{version}/openvino_toolkit_{version}.msix',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://docs.openvino.ai/2026/about-openvino/release-notes-openvino.html',
		},
	});
}

export default {
	'Intel.OpenVINOToolkit.2026.2.0': openVINOToolkit('2'),
	'Intel.OpenVINOToolkit.2026.3.0': openVINOToolkit('3'),
};
