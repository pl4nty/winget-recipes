export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Blackphi6',
		repo: 'pause-resume-audio-fade-windows',
	},
	urls: [
		'https://github.com/Blackphi6/pause-resume-audio-fade-windows/releases/download/v{version}/PauseResumeAudioFade.exe',
	],
});
