export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JNX03',
		repo: 'Flowtake',
	},
	urls: [
		'https://github.com/JNX03/Flowtake/releases/download/{github.rawTag}/Flowtake_{version}_x64_en-US.msi',
		'https://github.com/JNX03/Flowtake/releases/download/{github.rawTag}/Flowtake_{version}_x64-setup.exe',
	],
});
