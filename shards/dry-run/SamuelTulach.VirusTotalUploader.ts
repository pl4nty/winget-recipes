export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SamuelTulach',
		repo: 'VirusTotalUploader',
	},
	urls: [
		'https://github.com/SamuelTulach/VirusTotalUploader/releases/download/{version}/vt_setup.msi',
	],
});
