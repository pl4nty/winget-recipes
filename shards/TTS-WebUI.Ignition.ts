export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rsxdalv',
		repo: 'tts-webui-ignition',
		tagRegex: /^release-v/,
	},
	version: '{version}.0',
	urls: [
		'https://github.com/rsxdalv/tts-webui-ignition/releases/download/{github.rawTag}/tts-webui-igniter-win_x64.exe',
	],
});
