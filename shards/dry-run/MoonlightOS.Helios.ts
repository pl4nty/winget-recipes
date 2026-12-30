export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moonlight-os',
		repo: 'helios',
	},
	urls: ['https://github.com/moonlight-os/helios/releases/download/{github.rawTag}/Helios.exe'],
});
