export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.nvidia.com/en-us/geforce/broadcasting/broadcast-sdk/resources/',
		regex: /\/sdk\/VFX\/nvidia_video_effects_sdk_installer_v(\d+(?:\.\d+)+)_turing\.exe/i,
	},
	urls: [
		'https://international.download.nvidia.com/Windows/broadcast/sdk/VFX/nvidia_video_effects_sdk_installer_v{version}_turing.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.nvidia.com/en-us/geforce/broadcasting/broadcast-sdk/resources/',
	},
});
