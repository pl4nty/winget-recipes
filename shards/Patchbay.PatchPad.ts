export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Patchbay-s',
		repo: 'PatchPad',
	},
	urls: [
		'https://github.com/Patchbay-s/PatchPad/releases/download/v{version}/PatchPad_{version}_windows-x64_en-US.msi',
		'https://github.com/Patchbay-s/PatchPad/releases/download/v{version}/PatchPad_{version}_windows-x64-setup.exe',
	],
});
