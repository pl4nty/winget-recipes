export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://storage.openvinotoolkit.org/filetree.json',
		regex: /openvino_toolkit_(2026\.2\.0\.\d+)\.msix/i,
	},
	urls: [
		'https://storage.openvinotoolkit.org/repositories/openvino/winget/{version}/openvino_toolkit_{version}.msix',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.openvino.ai/2026/about-openvino/release-notes-openvino.html',
	},
});
