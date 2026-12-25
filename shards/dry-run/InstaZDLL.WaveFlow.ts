export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'InstaZDLL',
		repo: 'WaveFlow',
	},
	urls: [
		'https://github.com/InstaZDLL/WaveFlow/releases/download/v{version}/WaveFlow_{version}_windows-x86_64-setup.exe',
		'https://github.com/InstaZDLL/WaveFlow/releases/download/v{version}/WaveFlow_{version}_windows-x86_64.msi',
	],
});
